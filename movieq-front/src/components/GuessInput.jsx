/**
 * GuessInput — Controlled text input + submit button for the player's guess.
 *
 * @param {{
 *   value: string,
 *   onChange: (value: string) => void,
 *   onSubmit: () => void,
 *   clueIndex: number,
 *   maxClues: number,
 *   disabled?: boolean,
 * }} props
 */
export default function GuessInput({
  value,
  onChange,
  onSubmit,
  clueIndex,
  maxClues,
  disabled = false,
}) {
  const isLastClue = clueIndex === maxClues - 1;
  const remainingGuesses = maxClues - clueIndex;

  /**
   * @param {React.FormEvent<HTMLFormElement>} e
   */
  function handleSubmit(e) {
    e.preventDefault();
    onSubmit();
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Remaining guesses badge */}
      <p className="text-xs text-zinc-500">
        {isLastClue ? (
          <span className="text-amber-400">Last chance — make it count!</span>
        ) : (
          <>
            {remainingGuesses} guess
            {remainingGuesses !== 1 ? "es" : ""} remaining
          </>
        )}
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex gap-2 sm:gap-3"
        role="search"
        aria-label="Movie title guess"
      >
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder="Type the movie title…"
          autoComplete="off"
          spellCheck="false"
          aria-label="Movie title"
          className="
            min-w-0 flex-1 rounded-lg border border-zinc-700 bg-cinema-800 px-4 py-3
            text-sm text-white placeholder-zinc-500
            transition-colors duration-200
            hover:border-zinc-600
            focus:border-gold-400/60 focus:outline-none focus:ring-2 focus:ring-gold-400/20
            disabled:cursor-not-allowed disabled:opacity-50
          "
        />
        <button
          type="submit"
          disabled={disabled || value.trim() === ""}
          className="
            shrink-0 cursor-pointer rounded-lg border border-gold-400/40 bg-gold-400 px-6 py-3
            text-sm font-semibold text-cinema-950
            transition-all duration-200
            hover:bg-gold-300 hover:shadow-[0_0_20px_rgba(245,200,66,0.35)]
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400
            active:scale-95
            disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-gold-400 disabled:hover:shadow-none
          "
        >
          Submit
        </button>
      </form>
    </div>
  );
}
