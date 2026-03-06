# MovIQ — Implementation Decisions

This document explains every major technical decision made while building the MovIQ front end,
written so that someone with little or no programming background can follow along.

---

## 1. Framework — React

**What it is:**
React is a popular JavaScript library made by Meta (Facebook) for building user interfaces.
Instead of writing one giant page, you build small, reusable pieces called **components**
(think of them like Lego bricks) and snap them together.

**Why we chose it:**

- The project was already set up with React (it was in the starter files).
- React is the industry standard for this kind of interactive, multi-screen app.
- It handles updating the screen automatically whenever data changes — so when a new
  clue is revealed, only that part of the page refreshes, not the whole thing.

---

## 2. Build Tool — Vite

**What it is:**
Vite is the program that takes all the code files and turns them into something a browser
can actually understand and display. It also runs a local development server so you can
preview the app on your computer while building it.

**Why we chose it:**

- It was already configured in the project.
- It is significantly faster than older alternatives (like Create React App).
- It has official support for Tailwind CSS v4 via a simple plugin.

---

## 3. CSS Framework — Tailwind CSS v4

**What it is:**
Tailwind CSS is a styling toolkit. Instead of writing a separate stylesheet full of custom
style rules, you apply small, pre-made style classes directly in your HTML/JSX code.
For example, `text-xl` makes text large, `rounded-lg` makes corners rounded, `p-4` adds
padding (breathing room) around an element.

**Why we chose it:**

- The user specifically suggested Tailwind.
- In Tailwind v4 there is no separate config file to maintain — it works through
  a single CSS file and a Vite plugin, which keeps the project simpler.
- Styles live right next to the element they affect, making it easy to see what
  something will look like without jumping between files.
- It produces a very small CSS file in production because it automatically removes
  unused styles.

**How it was installed:**
Two packages were added — `tailwindcss` (the core) and `@tailwindcss/vite` (the Vite
plugin). One line was added to `vite.config.js` to activate the plugin, and one line
(`@import "tailwindcss"`) was added to `index.css` to load the styles.

---

## 4. Custom Design Tokens (colour palette)

**What they are:**
Design tokens are named values for colours, fonts, and spacing that are defined once and
reused everywhere. Ours live in `src/index.css` inside a `@theme {}` block.

| Token name   | Value                | Used for                        |
| ------------ | -------------------- | ------------------------------- |
| `cinema-950` | Very dark near-black | Page background                 |
| `cinema-900` | Dark navy-black      | Card backgrounds                |
| `cinema-800` | Deep navy            | Input field backgrounds         |
| `gold-400`   | Warm gold `#f5c842`  | Primary accent, buttons, titles |
| `gold-300`   | Light gold           | Button hover state              |

**Why custom tokens:**
Tailwind's built-in colours are generic. Giving the app its own named palette means every
component uses the same exact shades and the design stays consistent. If the brand colour
ever needs to change, you update it in one place and it updates everywhere.

---

## 5. Folder Structure

```
src/
├── data/          ← Mock (fake) data that pretends to be an API
├── hooks/         ← Reusable logic that is not tied to any one visual component
├── components/    ← All the visual building blocks (screens, cards, inputs)
└── App.jsx        ← The top-level file that decides which screen to show
```

**Why this structure:**
Separating data, logic, and visuals is a best practice called **Separation of Concerns**.
It means:

- If the design changes, you only touch `components/`.
- If the game rules change, you only touch `hooks/`.
- When a real API is ready, you only touch `data/`.

Nothing about the visual components needs to change to swap in real data later.

---

## 6. State Management — `useReducer`

**What "state" is:**
State is just the app's memory at any given moment — which screen is showing, what the
player has typed, which clue number we're on, whether they won or lost.

**What `useReducer` is:**
React gives you two main ways to manage state. The simpler one (`useState`) works well for
a single value. `useReducer` is used when multiple related values need to change together
in predictable ways. Think of it like a vending machine:

- The **state** is what's currently inside and what the display shows.
- An **action** is when you press a button (e.g. "B3").
- The **reducer** is the machine's internal logic that decides what happens next.

**Actions we defined:**

| Action         | What triggers it              | What it does                                                 |
| -------------- | ----------------------------- | ------------------------------------------------------------ |
| `START_GAME`   | Player clicks "Start Game"    | Picks a random movie, resets everything, goes to game screen |
| `SET_GUESS`    | Player types in the input box | Updates the stored guess text                                |
| `SUBMIT_GUESS` | Player clicks "Submit"        | Checks if guess is correct; advances clue or ends game       |
| `PLAY_AGAIN`   | Player clicks "Play Again"    | Resets everything back to the landing screen                 |

**Why `useReducer` over `useState`:**
The game has 5 pieces of state that all change together when an action happens. Using
`useReducer` keeps all that logic in one predictable place (`gameReducer` function) instead
of scattered across multiple `useState` calls.

---

## 7. The `useGame` Hook

**What a hook is:**
In React, a "hook" is a function whose name starts with `use`. It lets you package up
logic and data so any component can use them without duplicating code.

**What `useGame` does:**
It wraps the `useReducer` described above and exposes clean, simple functions:
`startGame()`, `setGuess()`, `submitGuess()`, `playAgain()`. Components just call these
functions — they never have to know how the reducer works internally.

**Why this matters:**
`App.jsx` stays very clean and readable. It just asks "which screen am I on?" and renders
the right component. All game logic is isolated in one file.

---

## 8. Screen Routing — Conditional Rendering

**What it is:**
There is no separate "router" library installed. Instead, `App.jsx` reads the `screen`
value from `useGame` and renders a different component based on it:

- `screen === 'landing'` → show `<LandingPage />`
- `screen === 'game'` → show `<GameScreen />`
- `screen === 'result'` → show `<ResultScreen />`

**Why not a router library (like React Router):**
The app only has three screens and they follow a strict linear flow
(landing → game → result → landing). A full router library would add complexity and file
size without any benefit. Simple conditional rendering is the right tool here.

---

## 9. Mock Data (`src/data/mockMovies.js`)

**What it is:**
A JavaScript file containing 5 hand-written movie objects. Each movie has:

- `title` — the answer the player must guess
- `poster` — a URL to a real movie poster image (from The Movie Database)
- `description` — a short plot summary shown on the result screen
- `clues` — an array of exactly 3 strings, ordered from vague to revealing

**Why mock data:**
The real back-end API does not exist yet. Using mock data lets the front end be fully
built and tested independently. When the real API is ready, only the `getRandomMovie()`
function in this file needs to be updated — nothing else changes.

---

## 10. Components — What Each One Does

### `LandingPage.jsx`

The welcome/start screen. Contains the MovIQ logo, a tagline, a short description of the
rules, and the "Start Game" button. Purely presentational — it receives one prop (`onStart`)
which is the function to call when the button is clicked.

### `ClueCard.jsx`

A single card that displays one clue. It also shows a progress indicator (gold pip dots)
and a labelled badge ("First Clue", "Second Clue", etc.). Each card plays a slide-in
animation when it appears, defined in `index.css` as a `@keyframes` rule.

### `GuessInput.jsx`

The text field and "Submit" button. It is a **controlled input**, meaning React owns the
value — every keystroke updates the state via `onGuessChange`, and the displayed value
always reflects what React says it should be. The submit button is disabled when the input
is empty to prevent blank guesses.

### `GameScreen.jsx`

The main game view. It takes the current `clueIndex` and slices the movie's clue array to
show only the clues revealed so far. It also shows a "wrong guess" banner if the player
is past the first clue.

### `ResultScreen.jsx`

The end screen. Shows a win/lose message, the movie poster (hidden during the game to
avoid spoilers), the movie title, and its description. The title message adapts based on
how many clues were needed ("Genius!" for 1 clue, "Well Played!" for 2, "You Got It!" for 3).

---

## 11. Accessibility

Several small but important details were added so the app works for everyone:

| Feature                              | What it does                                                  |
| ------------------------------------ | ------------------------------------------------------------- |
| `aria-live="polite"`                 | Screen readers announce clue progress updates automatically   |
| `role="alert"`                       | Screen readers immediately read out the "wrong guess" message |
| `aria-label` on inputs               | Screen readers describe what the input is for                 |
| `focus-visible` styles               | Keyboard users see a clear gold outline when navigating       |
| `role="img"` + `aria-label` on emoji | Screen readers give emoji a meaningful description            |

---

## 12. Responsiveness

The layout is designed **mobile-first**: it looks good on a small phone screen by default,
and a few Tailwind breakpoint prefixes (e.g. `sm:text-5xl`) make it scale up elegantly on
larger screens. Max-width containers (`max-w-xl`, `max-w-lg`) stop content from stretching
uncomfortably wide on big monitors.

---

## Future changes this architecture makes easy

| Change                         | What you would do                                                    |
| ------------------------------ | -------------------------------------------------------------------- |
| Connect a real API             | Replace `getRandomMovie()` in `mockMovies.js` with a `fetch()` call  |
| Add more movies                | Add objects to the `mockMovies` array                                |
| Change brand colour            | Update `--color-gold-400` in `index.css`                             |
| Add a score/leaderboard screen | Add a new `screen` value, a new component, and a case in the reducer |
| Add page transitions           | Wrap screen renders in an animation library (e.g. Framer Motion)     |
