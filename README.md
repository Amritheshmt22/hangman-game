# Hangman

The classic word-guessing game in the browser. Runs entirely with plain HTML, CSS, and JavaScript. No libraries, no build step.

## How to Play

Open `index.html` in any modern browser. A random word is hidden as underscores. Guess letters by clicking the on-screen keyboard or pressing keys on your keyboard.

- Each correct guess reveals every position of that letter
- Each wrong guess adds to your missed list; six wrong guesses ends the game
- Reveal the whole word to win
- **New Game** starts a fresh round

## Practice Mode

Add `?word=` to the URL to practice a specific word, for example `index.html?word=planet`. New games then restart with that word, which is handy for challenging a friend. Without it, every new game picks a random word from the built-in list of 24 words.

## Files

- `index.html` - page structure
- `styles.css` - styling and responsive layout
- `script.js` - word list and all game logic

## Running the Tests

`test-runner.html` is a small local test harness used during development. Open it as `test-runner.html?word=planet` in a browser and it runs functional checks (masking, reveals, win and loss paths, duplicate-guess handling, keyboard input, reset) and prints the results on the page. It is not needed to play the game.

## Note

Built with AI assistance as a daily frontend practice project.
