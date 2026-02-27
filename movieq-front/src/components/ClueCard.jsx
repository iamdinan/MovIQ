/**
 * ClueCard — Displays a single revealed clue with an animated entrance.
 *
 * @param {{
 *   index: number,
 *   text: string,
 *   total: number,
 * }} props
 */
export default function ClueCard({ index, text, total }) {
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

      {/* Clue text */}
      <p className="text-base leading-relaxed text-zinc-200">{text}</p>
    </div>
  );
}
