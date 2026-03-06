/**
 * Opens a Google search for the given query in a new tab.
 * @param {string} query
 */
function googleSearchUrl(query) {
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

/**
 * ClueCard — Displays a single revealed clue with an animated entrance.
 * Renders differently based on the clue type:
 *   - overview : movie plot summary
 *   - details  : production company, genres, and release year
 *   - cast     : director and top cast members
 *
 * @param {{
 *   index: number,
 *   clue: import('../data/mockMovies').Clue,
 *   total: number,
 * }} props
 */
export default function ClueCard({ index, clue, total }) {
  const labels = ["First", "Second", "Third"];
  const label = labels[index] ?? `Clue ${index + 1}`;

  return (
    <div
      className="clue-card-enter border-cinema bg-card rounded-xl p-5 glow-gold"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Clue header */}
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/25 bg-gold-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gold-400">
          <span
            className="h-1.5 w-1.5 rounded-full bg-gold-400"
            aria-hidden="true"
          />
          {label} Clue
        </span>

        {/* Pip indicators */}
        <span
          className="flex gap-1"
          aria-label={`Clue ${index + 1} of ${total}`}
        >
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={`h-1.5 w-4 rounded-full transition-colors duration-300 ${
                i <= index ? "bg-gold-400" : "bg-zinc-700"
              }`}
            />
          ))}
        </span>
      </div>

      {/* Clue body — varies by type */}
      {clue.type === "overview" && (
        <p className="text-base leading-relaxed text-zinc-200">{clue.text}</p>
      )}

      {clue.type === "details" && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          <dt className="font-semibold text-zinc-400">Studio</dt>
          <dd>
            <a
              href={googleSearchUrl(clue.productionCompany)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-200 underline decoration-zinc-600 underline-offset-2 hover:text-gold-400 hover:decoration-gold-400 transition-colors duration-150"
            >
              {clue.productionCompany}
            </a>
          </dd>

          <dt className="font-semibold text-zinc-400">Genre</dt>
          <dd className="flex flex-wrap gap-1">
            {clue.genres.map((g) => (
              <span
                key={g}
                className="rounded-full border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300"
              >
                {g}
              </span>
            ))}
          </dd>

          <dt className="font-semibold text-zinc-400">Released</dt>
          <dd className="text-zinc-200">{clue.releaseYear}</dd>
        </dl>
      )}

      {clue.type === "cast" && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          <dt className="font-semibold text-zinc-400">Director</dt>
          <dd>
            <a
              href={googleSearchUrl(clue.director)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-200 underline decoration-zinc-600 underline-offset-2 hover:text-gold-400 hover:decoration-gold-400 transition-colors duration-150"
            >
              {clue.director}
            </a>
          </dd>

          <dt className="font-semibold text-zinc-400">Cast</dt>
          <dd className="flex flex-wrap gap-1">
            {clue.actors.map((actor) => (
              <a
                key={actor}
                href={googleSearchUrl(actor)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300 hover:border-gold-400/50 hover:text-gold-400 transition-colors duration-150"
              >
                {actor}
              </a>
            ))}
          </dd>
        </dl>
      )}
    </div>
  );
}
