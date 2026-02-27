import { useEffect, useState } from "react";

/**
 * ResultScreen — Shown after the game ends (win or lose).
 * Displays the movie poster, title, description, and a play-again button.
 *
 * @param {{
 *   movie: import('../data/mockMovies').Movie,
 *   result: 'win' | 'lose',
 *   clueIndex: number,
 *   onPlayAgain: () => void,
 * }} props
 */
export default function ResultScreen({
  movie,
  result,
  clueIndex,
  onPlayAgain,
}) {
  const isWin = result === "win";

  /** Scroll to top instantly when this screen mounts. */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  /** Track whether the poster image has finished loading. */
  const [posterLoaded, setPosterLoaded] = useState(false);

  const verdict = isWin
    ? clueIndex === 0
      ? "Genius!"
      : clueIndex === 1
        ? "Well Played!"
        : "You Got It!"
    : "Better Luck Next Time";

  return (
    <main className="flex flex-1 flex-col items-center px-4 py-10 sm:py-14">
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 ${
          isWin
            ? "bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(245,200,66,0.07),transparent)]"
            : "bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(239,68,68,0.07),transparent)]"
        }`}
      />

      <div className="relative z-10 w-full max-w-md">
        {/* Poster hero with verdict overlaid */}
        <div
          className="relative w-full overflow-hidden rounded-2xl shadow-2xl"
          aria-live="assertive"
        >
          {/* Shimmer skeleton shown while poster is loading */}
          {!posterLoaded && (
            <div
              className="absolute inset-0 z-10 h-72 sm:h-80 animate-shimmer bg-[linear-gradient(90deg,#1a1a2e_25%,#16213e_50%,#1a1a2e_75%)] bg-[length:200%_100%]"
              aria-hidden="true"
            />
          )}
          <img
            src={movie.poster}
            alt={`${movie.title} poster`}
            className={`h-72 w-full object-cover object-center sm:h-80 transition-opacity duration-500 ${
              posterLoaded ? "opacity-100" : "opacity-0"
            }`}
            loading="eager"
            decoding="async"
            onLoad={() => setPosterLoaded(true)}
          />

          {/* Deep gradient so text is always readable */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-cinema-950 via-cinema-950/55 to-transparent"
          />

          {/* Verdict overlay */}
          <div className="absolute inset-x-0 bottom-0 p-6">
            <span
              className={`mb-2.5 inline-block rounded-full px-3 py-0.5 text-xs font-semibold uppercase tracking-widest ${
                isWin
                  ? "bg-gold-400/20 text-gold-300"
                  : "bg-red-500/20 text-red-400"
              }`}
            >
              {isWin
                ? `Solved in ${clueIndex + 1} clue${
                    clueIndex + 1 !== 1 ? "s" : ""
                  }`
                : "Not this time"}
            </span>
            <h2
              className={`text-3xl font-bold leading-tight sm:text-4xl ${
                isWin ? "text-gold-400" : "text-white"
              }`}
            >
              {verdict}
            </h2>
          </div>
        </div>

        {/* Divider with label */}
        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/8" />
          <span className="text-xs font-medium uppercase tracking-widest text-zinc-500">
            The movie was
          </span>
          <div className="h-px flex-1 bg-white/8" />
        </div>

        {/* Movie info */}
        <div>
          <h3 className="mb-3 text-2xl font-bold text-white">{movie.title}</h3>
          <p className="text-sm leading-relaxed text-zinc-400">
            {movie.description}
          </p>
        </div>

        {/* Play again */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onPlayAgain}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-gold-400/40 bg-transparent px-8 py-3.5 text-sm font-semibold text-gold-400 transition-all duration-300 hover:bg-gold-400 hover:text-cinema-950 hover:shadow-[0_0_28px_rgba(245,200,66,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 active:scale-95"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M15.312 11.424a5.5 5.5 0 0 1-9.201 2.466l-.312-.311h2.433a.75.75 0 0 0 0-1.5H5.498a.75.75 0 0 0-.75.75v3.236a.75.75 0 0 0 1.5 0v-1.73l.31.31a7 7 0 0 0 11.712-3.138.75.75 0 0 0-1.449-.39Zm1.23-3.723a.75.75 0 0 0 .219-.53V3.936a.75.75 0 0 0-1.5 0v1.732l-.31-.31A7 7 0 0 0 3.239 7.498a.75.75 0 1 0 1.449.389A5.5 5.5 0 0 1 13.89 5.42l.311.31h-2.432a.75.75 0 0 0 0 1.5h3.434a.75.75 0 0 0 .53-.219Z"
                clipRule="evenodd"
              />
            </svg>
            Play Again
          </button>
        </div>
      </div>
    </main>
  );
}
