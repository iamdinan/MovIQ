/**
 * Header — Persistent top navigation bar shown on every screen.
 * Sticky so it stays visible while content scrolls.
 *
 * @param {{ onHome: () => void }} props
 */
export default function Header({ onHome }) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-cinema-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        {/* Logo + wordmark */}
        <button
          onClick={onHome}
          className="flex items-center gap-2.5 cursor-pointer rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60"
          aria-label="Go to homepage"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-md border border-gold-400/30 bg-cinema-800">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-3.5 w-3.5 text-gold-400"
              aria-hidden="true"
            >
              <path d="M4 4h2v2H4V4Zm4 0h2v2H8V4Zm4 0h2v2h-2V4Zm4 0h2v2h-2V4ZM4 8h2v2H4V8Zm8 0h2v2h-2V8ZM4 12h2v2H4v-2Zm8 0h2v2h-2v-2ZM4 16h2v2H4v-2Zm4 0h2v2H8v-2Zm4 0h2v2h-2v-2Zm4 0h2v2h-2v-2Z" />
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
          <span className="font-display text-lg font-bold tracking-tight text-gradient-gold">
            MovIQ
          </span>
        </button>

        {/* Right — tagline badge */}
        <span className="hidden items-center gap-1.5 rounded-full border border-white/8 bg-white/4 px-3 py-1 text-xs font-medium text-zinc-400 sm:flex">
          <span
            className="h-1.5 w-1.5 rounded-full bg-gold-400"
            aria-hidden="true"
          />
          3 clues · 1 movie · can you guess it?
        </span>
      </div>
    </header>
  );
}
