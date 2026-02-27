import { useState } from "react";

/**
 * LandingPage — The entry screen shown before a game starts.
 *
 * @param {{ onStart: () => void }} props
 */
export default function LandingPage({ onStart }) {
  /** Track whether the background image has loaded so we can fade it in. */
  const [bgLoaded, setBgLoaded] = useState(false);
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-16">
      {/* Cinematic background image — The Dark Knight (2008) */}
      <img
        src="https://image.tmdb.org/t/p/w1280/dqK9Hag1054tghRQSqLSfrkvQnA.jpg"
        alt=""
        aria-hidden="true"
        decoding="async"
        onLoad={() => setBgLoaded(true)}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          bgLoaded ? "opacity-30" : "opacity-0"
        }`}
      />

      {/* Dark vignette overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cinema-950 via-cinema-950/70 to-cinema-950/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_120%,rgba(245,200,66,0.08),transparent)]"
      />

      {/* Content — z-10 lifts everything above the absolute overlays */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo mark */}
        <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-gold-400/30 bg-cinema-800/80 glow-gold backdrop-blur-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-9 w-9 text-gold-400"
            aria-hidden="true"
          >
            <path d="M4 4h2v2H4V4Zm0 4h2v2H4V8Zm0 4h2v2H4v-2Zm0 4h2v2H4v-2Zm4-12h2v2H8V4ZM8 12h2v2H8v-2Zm0 8h2v2H8v-2Zm4-16h2v2h-2V4Zm0 4h2v2h-2V8Zm0 4h2v2h-2v-2Zm0 4h2v2h-2v-2Zm4-12h2v2h-2V4Zm0 8h2v2h-2v-2Zm0 8h2v2h-2v-2Zm4-16h2v2h-2V4Zm0 4h2v2h-2V8Zm0 4h2v2h-2v-2Zm0 4h2v2h-2v-2Z" />
            <rect
              x="2"
              y="2"
              width="20"
              height="20"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
        </div>

        {/* Heading */}
        <h1 className="mb-3 text-center font-display text-6xl font-bold tracking-tight text-gradient-gold sm:text-7xl">
          MovIQ
        </h1>

        <p className="mb-2 text-center text-lg font-medium tracking-widest text-gold-400/70 uppercase">
          Can you name the movie?
        </p>

        <p className="mb-12 max-w-sm text-center text-sm leading-relaxed text-zinc-400">
          You&#39;ll receive up to&nbsp;
          <strong className="text-white">3 clues</strong>. The fewer clues you
          need, the sharper your movie IQ.
        </p>

        {/* Start button */}
        <button
          type="button"
          onClick={onStart}
          className="group relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400 px-10 py-4 text-base font-semibold text-cinema-950 shadow-lg transition-all duration-300 hover:bg-gold-300 hover:shadow-[0_0_32px_rgba(245,200,66,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 active:scale-95"
        >
          <span>Start Game</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {/* Footer hint */}
        <p className="mt-16 text-xs text-zinc-600">
          Powered by{" "}
          <a
            href="https://www.themoviedb.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 underline underline-offset-2 transition-colors hover:text-gold-400"
          >
            TMDB
          </a>
        </p>
      </div>
    </main>
  );
}
