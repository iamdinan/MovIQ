/**
 * Preloader — Full-screen cinematic overlay shown during transitions
 * (game start & play again) while the next screen is being prepared.
 */
export default function Preloader() {
  return (
    <div
      className="preloader-fade fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cinema-950"
      role="status"
      aria-label="Loading"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(245,200,66,0.06),transparent)]"
      />

      {/* Spinner ring + film reel icon */}
      <div className="relative mb-7 h-20 w-20">
        {/* Static track ring */}
        <div className="absolute inset-0 rounded-full border-2 border-white/5" />
        {/* Spinning accent ring */}
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-gold-400"
          style={{ animationDuration: "900ms" }}
        />
        {/* Film reel icon centred inside the ring */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/25 bg-cinema-800">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5 text-gold-400"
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
        </div>
      </div>

      {/* Label */}
      <p
        className="preloader-text text-sm font-medium tracking-widest text-gold-400/70 uppercase"
        aria-hidden="true"
      >
        Picking your movie&hellip;
      </p>

      {/* Dot-pulse row */}
      <div className="mt-4 flex gap-1.5" aria-hidden="true">
        <span
          className="dot-pulse h-1.5 w-1.5 rounded-full bg-gold-400/50"
          style={{ animationDelay: "0ms" }}
        />
        <span
          className="dot-pulse h-1.5 w-1.5 rounded-full bg-gold-400/50"
          style={{ animationDelay: "200ms" }}
        />
        <span
          className="dot-pulse h-1.5 w-1.5 rounded-full bg-gold-400/50"
          style={{ animationDelay: "400ms" }}
        />
      </div>
    </div>
  );
}
