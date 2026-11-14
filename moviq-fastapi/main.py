import os
import random
from pathlib import Path
from typing import Annotated, Literal, Union

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Explicitly load .env from the same directory as this file
load_dotenv(dotenv_path=Path(__file__).parent / ".env")

TMDB_API_KEY = os.getenv("TMDB_API_KEY")
TMDB_BASE_URL = os.getenv("TMDB_BASE_URL")
TMDB_IMAGE_BASE = os.getenv("TMDB_IMAGE_BASE")
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")

app = FastAPI(title="MovIQ API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.middleware("http")
async def strip_vercel_function_prefix(request, call_next):
    """Keep FastAPI routes independent of Vercel's /api function prefix."""
    path = request.scope["path"]
    if path == "/api" or path.startswith("/api/"):
        request.scope["path"] = path[4:] or "/"
    return await call_next(request)


# ---------------------------------------------------------------------------
# Pydantic models — mirror the frontend clue types exactly
# ---------------------------------------------------------------------------

class OverviewClue(BaseModel):
    type: Literal["overview"]
    text: str


class DetailsClue(BaseModel):
    type: Literal["details"]
    productionCompany: str
    genres: list[str]
    releaseYear: int


class CastClue(BaseModel):
    type: Literal["cast"]
    director: str
    actors: list[str]  # exactly 3


Clue = Annotated[Union[OverviewClue, DetailsClue, CastClue], ...]


class MovieResponse(BaseModel):
    id: int
    title: str
    poster: str
    clues: tuple[OverviewClue, DetailsClue, CastClue]


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _check_api_key() -> str:
    if not TMDB_API_KEY:
        raise HTTPException(
            status_code=500,
            detail="TMDB_API_KEY is not set. Add it to your .env file.",
        )
    return TMDB_API_KEY


async def _tmdb_get(client: httpx.AsyncClient, path: str, **params) -> dict:
    """Make an authenticated GET request to the TMDB API."""
    response = await client.get(
        f"{TMDB_BASE_URL}{path}",
        params={"api_key": _check_api_key(), "language": "en-US", **params},
    )
    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail=f"TMDB error on {path}: {response.text}",
        )
    return response.json()


async def _build_movie_response(movie_id: int) -> MovieResponse:
    """Fetch movie details + credits from TMDB and assemble the clue structure."""
    async with httpx.AsyncClient() as client:
        # Fetch details and credits concurrently
        details_task = _tmdb_get(client, f"/movie/{movie_id}")
        credits_task = _tmdb_get(client, f"/movie/{movie_id}/credits")

        import asyncio
        details, credits = await asyncio.gather(details_task, credits_task)

    # --- Clue 1: overview ---
    overview_clue = OverviewClue(
        type="overview",
        text=details.get("overview") or "No overview available.",
    )

    # --- Clue 2: details ---
    companies = details.get("production_companies", [])
    production_company = companies[0]["name"] if companies else "Unknown"

    genres = [g["name"] for g in details.get("genres", [])]

    release_year_raw = details.get("release_date", "")
    release_year = int(release_year_raw[:4]) if release_year_raw else 0

    details_clue = DetailsClue(
        type="details",
        productionCompany=production_company,
        genres=genres,
        releaseYear=release_year,
    )

    # --- Clue 3: cast ---
    crew = credits.get("crew", [])
    directors = [p["name"] for p in crew if p.get("job") == "Director"]
    director = directors[0] if directors else "Unknown"

    cast = credits.get("cast", [])
    actors = [p["name"] for p in cast[:3]]
    # Pad to exactly 3 if for some reason fewer actors are returned
    while len(actors) < 3:
        actors.append("Unknown")

    cast_clue = CastClue(type="cast", director=director, actors=actors)

    poster_path = details.get("poster_path", "")
    poster = f"{TMDB_IMAGE_BASE}{poster_path}" if poster_path else ""

    return MovieResponse(
        id=details["id"],
        title=details["title"],
        poster=poster,
        clues=(overview_clue, details_clue, cast_clue),
    )


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.get("/")
async def root():
    return {"message": "MovIQ is Online !!!"}


@app.get("/movie/random", response_model=MovieResponse)
async def get_random_movie():
    """
    Returns a random movie from TMDB's top-rated list with the three
    structured clues used by the game (overview, details, cast).
    """
    async with httpx.AsyncClient() as client:
        # Pick a random page from the first 10 pages of top-rated movies
        page = random.randint(1, 10)
        data = await _tmdb_get(client, "/movie/top_rated", page=page)

    results = data.get("results", [])
    if not results:
        raise HTTPException(status_code=503, detail="No movies returned from TMDB.")

    # Filter out movies without a poster or overview
    valid = [m for m in results if m.get("poster_path") and m.get("overview")]
    if not valid:
        valid = results

    movie = random.choice(valid)
    return await _build_movie_response(movie["id"])


@app.get("/movie/{movie_id}", response_model=MovieResponse)
async def get_movie_by_id(movie_id: int):
    """
    Returns a specific movie by its TMDB ID with the three structured clues.
    Useful for testing with a known movie (e.g. 155 = The Dark Knight).
    """
    return await _build_movie_response(movie_id)
