import ClueCard from "./ClueCard";
import GuessInput from "./GuessInput";

/**
 * GameScreen — The main game view.
 * Displays revealed clues one by one and accepts the player's guesses.
 *
 * @param {{
 *   movie: import('../data/mockMovies').Movie,
 *   clueIndex: number,
 *   maxClues: number,
 *   guess: string,
 *   onGuessChange: (value: string) => void,
 *   onSubmit: () => void,
 * }} props
 */
export default function GameScreen({
  movie,
  clueIndex,
  maxClues,
  guess,
  onGuessChange,
  onSubmit,
}) {
  /** Clues revealed so far (clue 0 … clueIndex, inclusive) */
  const revealedClues = movie.clues.slice(0, clueIndex + 1);

  return (
    <main className="flex flex-1 flex-col items-center px-4 py-10 sm:py-14">
      {/* Game card */}
      <div className="w-full max-w-xl">
        {/* Clue progress indicator */}
        <div
          className="mb-6 flex items-center justify-between text-xs text-zinc-500"
          aria-live="polite"
          aria-atomic="true"
        >
          <span>
            Clue{" "}
            <span className="font-semibold text-gold-400">{clueIndex + 1}</span>
            {" / "}
            {maxClues}
          </span>
          <div className="flex gap-1.5">
            {Array.from({ length: maxClues }, (_, i) => (
              <div
                key={i}
                className={`h-1 rounded-full transition-all duration-500 ${
                  i <= clueIndex ? "w-8 bg-gold-400" : "w-4 bg-zinc-700"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Revealed clue cards */}
        <div className="mb-6 flex flex-col gap-4">
          {revealedClues.map((clue, i) => (
            <ClueCard key={i} index={i} clue={clue} total={maxClues} />
          ))}
        </div>

        {/* Wrong-guess feedback */}
        {clueIndex > 0 && (
          <p
            className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-2 text-center text-sm text-red-400"
            role="alert"
          >
            Not quite — here&apos;s another clue. Try again!
          </p>
        )}

        {/* Guess input */}
        <div className="border-cinema bg-card rounded-xl p-5">
          <GuessInput
            value={guess}
            onChange={onGuessChange}
            onSubmit={onSubmit}
            clueIndex={clueIndex}
            maxClues={maxClues}
            movieTitle={movie.title}
          />
        </div>

        {/* Hint */}
        <p className="mt-4 text-center text-xs text-zinc-600">
          Answers are not case-sensitive
        </p>
      </div>
    </main>
  );
}
