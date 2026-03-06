import { useGame } from "./hooks/useGame";
import Layout from "./components/Layout";
import LandingPage from "./components/LandingPage";
import GameScreen from "./components/GameScreen";
import ResultScreen from "./components/ResultScreen";
import Preloader from "./components/Preloader";

/**
 * App — Root component. Renders the correct screen based on the current
 * game state managed by the useGame hook.
 */
function App() {
  const {
    screen,
    movie,
    clueIndex,
    maxClues,
    guess,
    result,
    isLoading,
    error,
    startGame,
    setGuess,
    submitGuess,
    playAgain,
    goHome,
  } = useGame();

  return (
    <>
      {isLoading && <Preloader />}
      <Layout onHome={goHome}>
        {error && (
          <div className="flex flex-1 items-center justify-center px-4">
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-6 py-4 text-center text-sm text-red-400">
              {error}
            </p>
          </div>
        )}
        {!error && screen === "landing" && <LandingPage onStart={startGame} />}

        {screen === "game" && movie && (
          <GameScreen
            movie={movie}
            clueIndex={clueIndex}
            maxClues={maxClues}
            guess={guess}
            onGuessChange={setGuess}
            onSubmit={submitGuess}
          />
        )}

        {screen === "result" && movie && result && (
          <ResultScreen
            movie={movie}
            result={result}
            clueIndex={clueIndex}
            onPlayAgain={playAgain}
          />
        )}
      </Layout>
    </>
  );
}

export default App;
