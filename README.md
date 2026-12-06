# The Last Light of Gull Rock

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/ululnuta72/last-light-of-gull-rock/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/ululnuta72/last-light-of-gull-rock/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A point and click adventure. A storm is rising, the great lamp is dark, and the mail boat is feeling for the channel between the rocks. You are Wren, the keeper's apprentice. Old Tomas cannot climb the stairs tonight, so the light is yours to keep: brew his tea, earn the shed key, then oil, trim and light the lamp before the boat finds the rocks instead of the channel.

## Play

Open `game/index.html` in a desktop browser, or serve the `game/` folder with any static file server. No build step, no network.

- Click to walk; click a thing to use it
- Click an inventory object, then a thing, to combine them
- Arrow keys or WASD walk; Space uses the nearest hotspot; Esc puts an object down
- Dialogue choices answer to a click or their number key

## Structure

- `game/src/main.js` — game loop and input
- `game/src/scenes.js` — paints the yard, the cottage and the lamp room
- `game/src/hotspots.js` — clickable things and the puzzle logic
- `game/src/dialogue.js` — Tomas, who remembers what you have done
- `game/src/inventory.js` — carried objects and the inventory strip
- `game/src/character.js` — Wren and Tomas, drawn by silhouette
- `game/src/audio.js` — procedural wind, sea and feedback sounds
- `game/src/state.js` — story flags and the current objective

MIT licensed.
