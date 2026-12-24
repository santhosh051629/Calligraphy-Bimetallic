# Development notes

## Architecture
The game is a single-page HTML5 Canvas application. HTML provides the canvas, CSS scales the 960 × 600 game surface, and vanilla JavaScript owns state, input, simulation, drawing, and sound.

## Local setup
No dependencies are needed to play. Open `index.html` directly or serve the repository with a static HTTP server.

With Node.js 18+:
- `npm test` runs the built-in Node test suite.
- `npm run validate` checks the HTML shell and compiles the embedded JavaScript without running the browser game.

Keep input responsive, preserve keyboard and pointer controls, and update docs/tests whenever controls or core mechanics change.
