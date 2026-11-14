# MovIQ API

Base URL: `http://localhost:8000`
Interactive docs: `http://localhost:8000/docs`

When deployed as a Vercel project, set the project root to `moviq-fastapi`.
The Vercel configuration forwards requests through `api/index.py` while
preserving the FastAPI path, so the deployed base URL can be used directly.

---

## Endpoints

### `GET /`

Health check.

```json
{ "message": "MovIQ API is running" }
```

### `GET /movie/random`

Returns a random top-rated movie with three clues.

### `GET /movie/{movie_id}`

Returns a specific movie by TMDB ID (e.g. `155` = The Dark Knight).

---

## Response shape

```json
{
  "id": 155,
  "title": "The Dark Knight",
  "poster": "https://image.tmdb.org/t/p/w500/...",
  "clues": [
    { "type": "overview", "text": "..." },
    {
      "type": "details",
      "productionCompany": "...",
      "genres": ["..."],
      "releaseYear": 2008
    },
    { "type": "cast", "director": "...", "actors": ["...", "...", "..."] }
  ]
}
```

---

## Run the server

```bash
# from moviq-fastapi/
.venv/Scripts/python -m uvicorn main:app --reload
```
