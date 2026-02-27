import { useGame } from "./hooks/useGame";
import Layout from "./components/Layout";
import LandingPage from "./components/LandingPage";
import GameScreen from "./components/GameScreen";
import ResultScreen from "./components/ResultScreen";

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
    startGame,
    setGuess,
    submitGuess,
    playAgain,
  } = useGame();

  return (
    <Layout>
      {screen === "landing" && <LandingPage onStart={startGame} />}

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
  );
}

export default App;
