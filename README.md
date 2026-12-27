# Krishnillion

A daily trivia game about Krishna and the world of shastra. Seven prompts a day, 25 seconds each. The rarer the correct answer, the higher Krishna lifts Govardhan. Inspired by [Krillion](https://krillion.io).

This repository is the design: the page, the painting, the animations and the game flow. Prompts and answers live on a separate server and are never sent to the browser ahead of time, so you won't find them here.

## Try it

Open `index.html`. With no server set in `config.js`, it plays a few sample prompts so you can work on the design.

| File | What it does |
| --- | --- |
| `index.html` | Page and styles |
| `scene.js` | The painting: `setScene()`, `setStorm(0..1)` for rain and flood, `climb(points)` for the reward |
| `app.js` | Timer, correction prompt, results, previous days |
| `source.js` | The calls to the game server |
| `sample.js` | Made-up prompts for design work |
| `config.js` | The server's address |

Please don't post answers in issues or pull requests.
