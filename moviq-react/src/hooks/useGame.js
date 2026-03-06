import { useCallback, useReducer, useState } from 'react';
import { fetchRandomMovie } from '../api/movieApi';

/**
 * @typedef {'landing' | 'game' | 'result'} Screen
 * @typedef {'win' | 'lose' | null} GameResult
 *
 * @typedef {Object} GameState
 * @property {Screen} screen
 * @property {import('../data/mockMovies').Movie | null} movie
 * @property {number} clueIndex  - 0-based index of the currently visible clue
 * @property {string} guess      - current value of the text input
 * @property {GameResult} result
 */

/** @type {GameState} */
const INITIAL_STATE = {
  screen: 'landing',
  movie: null,
  clueIndex: 0,
  guess: '',
  result: null,
};

const MAX_CLUES = 3;

/**
 * @param {GameState} state
 * @param {{ type: string; payload?: unknown }} action
 * @returns {GameState}
 */
function gameReducer(state, action) {
  switch (action.type) {
    case 'START_GAME': {
      return {
        ...INITIAL_STATE,
        screen: 'game',
        movie: action.payload,
      };
    }

    case 'SET_GUESS': {
      return { ...state, guess: /** @type {string} */ (action.payload) };
    }

    case 'SUBMIT_GUESS': {
      const { movie, clueIndex, guess } = state;
      if (!movie) return state;

      const isCorrect =
        guess.trim().toLowerCase() === movie.title.trim().toLowerCase();

      if (isCorrect) {
        return { ...state, screen: 'result', result: 'win', guess: '' };
      }

      const nextClueIndex = clueIndex + 1;
      if (nextClueIndex >= MAX_CLUES) {
        return { ...state, screen: 'result', result: 'lose', guess: '' };
      }

      return { ...state, clueIndex: nextClueIndex, guess: '' };
    }

    case 'PLAY_AGAIN': {
      return {
        ...INITIAL_STATE,
        screen: 'game',
        movie: action.payload,
      };
    }

    case 'GO_HOME': {
      return INITIAL_STATE;
    }

    default:
      return state;
  }
}

/**
 * Central game logic hook.
 *
 * @returns {{
 *   screen: Screen,
 *   movie: import('../data/mockMovies').Movie | null,
 *   clueIndex: number,
 *   guess: string,
 *   result: GameResult,
 *   maxClues: number,
 *   isLoading: boolean,
 *   error: string | null,
 *   startGame: () => void,
 *   setGuess: (value: string) => void,
 *   submitGuess: () => void,
 *   playAgain: () => void,
 *   goHome: () => void,
 * }}
 */
export function useGame() {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const startGame = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const movie = await fetchRandomMovie();
      dispatch({ type: 'START_GAME', payload: movie });
    } catch (err) {
      setError('Failed to load a movie. Is the API running?');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const setGuess = useCallback(
    (value) => dispatch({ type: 'SET_GUESS', payload: value }),
    []
  );

  const submitGuess = useCallback(() => {
    if (state.guess.trim() === '') return;
    dispatch({ type: 'SUBMIT_GUESS' });
  }, [state.guess]);

  const playAgain = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const movie = await fetchRandomMovie();
      dispatch({ type: 'PLAY_AGAIN', payload: movie });
    } catch (err) {
      setError('Failed to load a movie. Is the API running?');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const goHome = useCallback(() => dispatch({ type: 'GO_HOME' }), []);

  return {
    screen: state.screen,
    movie: state.movie,
    clueIndex: state.clueIndex,
    guess: state.guess,
    result: state.result,
    maxClues: MAX_CLUES,
    isLoading,
    error,
    startGame,
    setGuess,
    submitGuess,
    playAgain,
    goHome,
  };
}
