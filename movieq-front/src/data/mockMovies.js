/**
 * Mock movie data simulating an API response.
 * Each movie contains a title, poster URL, description, and three ordered clues
 * from least to most revealing.
 *
 * @typedef {Object} Movie
 * @property {number} id
 * @property {string} title
 * @property {string} poster
 * @property {string} description
 * @property {[string, string, string]} clues
 */

/** @type {Movie[]} */
export const mockMovies = [
  {
    id: 1,
    title: "The Dark Knight",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description:
      "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    clues: [
      "A city gripped by fear watches its guardian pushed to the very edge of his moral code.",
      "A criminal with no name and a painted face declares that some men just want to watch the world burn.",
      "Gotham's caped crusader faces an anarchist clown in a battle of wills that will define a generation of superhero films.",
    ],
  },
  {
    id: 2,
    title: "Inception",
    poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    description:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    clues: [
      "A spinning top is the only thing standing between reality and illusion.",
      "A team of specialists descends through multiple layers of a sleeping target's subconscious mind.",
      "Dom Cobb uses dream-sharing technology to plant an idea deep inside a businessman's mind.",
    ],
  },
  {
    id: 3,
    title: "Interstellar",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    clues: [
      "Bookshelves and dust hold a message from beyond that only a child can sense.",
      "Through a wormhole near Saturn, astronauts search for a new home for a dying Earth.",
      "A father and NASA pilot leaves his daughter behind to travel to another galaxy and save the human race.",
    ],
  },
  {
    id: 4,
    title: "The Shawshank Redemption",
    poster: "https://image.tmdb.org/t/p/w500/lyQBXzOQSuE59IsHyhrp0qIiPAz.jpg",
    description:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    clues: [
      "A man carves a small figurine while an old library grows under his care inside grey stone walls.",
      "A poster of Rita Hayworth hides a secret that takes nearly 20 years to pay off.",
      "An innocent accountant survives Shawshank prison through patience, wit, and an enduring friendship with a fellow inmate.",
    ],
  },
  {
    id: 5,
    title: "Pulp Fiction",
    poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    description:
      "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
    clues: [
      "A mysterious briefcase glows with a golden light that no one in the film ever explains.",
      "Two hitmen have a lengthy philosophical debate about foot massages before carrying out a job.",
      "Quentin Tarantino weaves together the intersecting stories of Los Angeles criminals, told out of chronological order.",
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
