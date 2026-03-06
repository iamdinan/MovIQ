/**
 * Mock movie data simulating a TMDB API response.
 * Each movie has three structured clues revealed in order:
 *   1. overview  — the movie's plot summary
 *   2. details   — production company, genres, and release year
 *   3. cast      — director and top three cast members
 *
 * @typedef {{ type: 'overview'; text: string }} OverviewClue
 * @typedef {{ type: 'details'; productionCompany: string; genres: string[]; releaseYear: number }} DetailsClue
 * @typedef {{ type: 'cast'; director: string; actors: [string, string, string] }} CastClue
 * @typedef {OverviewClue | DetailsClue | CastClue} Clue
 *
 * @typedef {Object} Movie
 * @property {number} id
 * @property {string} title
 * @property {string} poster
 * @property {[OverviewClue, DetailsClue, CastClue]} clues
 */

/** @type {Movie[]} */
export const mockMovies = [
  {
    id: 1,
    title: "The Dark Knight",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    clues: [
      {
        type: "overview",
        text: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
      },
      {
        type: "details",
        productionCompany: "Warner Bros. Pictures",
        genres: ["Action", "Crime", "Drama"],
        releaseYear: 2008,
      },
      {
        type: "cast",
        director: "Christopher Nolan",
        actors: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
      },
    ],
  },
  {
    id: 2,
    title: "Inception",
    poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    clues: [
      {
        type: "overview",
        text: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
      },
      {
        type: "details",
        productionCompany: "Warner Bros. Pictures",
        genres: ["Action", "Adventure", "Science Fiction"],
        releaseYear: 2010,
      },
      {
        type: "cast",
        director: "Christopher Nolan",
        actors: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
      },
    ],
  },
  {
    id: 3,
    title: "Interstellar",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    clues: [
      {
        type: "overview",
        text: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      },
      {
        type: "details",
        productionCompany: "Paramount Pictures",
        genres: ["Adventure", "Drama", "Science Fiction"],
        releaseYear: 2014,
      },
      {
        type: "cast",
        director: "Christopher Nolan",
        actors: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
      },
    ],
  },
  {
    id: 4,
    title: "The Shawshank Redemption",
    poster: "https://image.tmdb.org/t/p/w500/lyQBXzOQSuE59IsHyhrp0qIiPAz.jpg",
    clues: [
      {
        type: "overview",
        text: "Framed in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison, where he puts his accounting skills to work for an amoral warden.",
      },
      {
        type: "details",
        productionCompany: "Castle Rock Entertainment",
        genres: ["Drama", "Crime"],
        releaseYear: 1994,
      },
      {
        type: "cast",
        director: "Frank Darabont",
        actors: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"],
      },
    ],
  },
  {
    id: 5,
    title: "Pulp Fiction",
    poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    clues: [
      {
        type: "overview",
        text: "A burger-loving hit man, his philosophical partner, a drug-addled gangster's moll and a washed-up boxer converge in this sprawling, comedic crime caper. Their adventures unfold in three stories that ingeniously trip back and forth in time.",
      },
      {
        type: "details",
        productionCompany: "Miramax Films",
        genres: ["Thriller", "Crime"],
        releaseYear: 1994,
      },
      {
        type: "cast",
        director: "Quentin Tarantino",
        actors: ["John Travolta", "Uma Thurman", "Samuel L. Jackson"],
      },
    ],
  },
];

/**
 * Returns a random movie from the mock dataset.
 * @returns {Movie}
 */
export function getRandomMovie() {
  const index = Math.floor(Math.random() * mockMovies.length);
  return mockMovies[index];
}
