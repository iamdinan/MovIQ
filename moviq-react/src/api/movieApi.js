const API_URL = import.meta.env.VITE_API_URL;

/**
 * Fetches a random movie from the MovIQ API.
 *
 * @returns {Promise<import('../data/mockMovies').Movie>}
 */
export async function fetchRandomMovie() {
  const response = await fetch(`${API_URL}/movie/random`);

  if (!response.ok) {
    throw new Error(`API error ${response.status}: ${response.statusText}`);
  }

  return response.json();
}
