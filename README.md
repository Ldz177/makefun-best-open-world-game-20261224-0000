# makefun-best-open-world-game-20261224-0000

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/Ldz177/makefun-best-open-world-game-20261224-0000/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/Ldz177/makefun-best-open-world-game-20261224-0000/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

## ✦ LIGHTLINE ATLAS — the road you draw is both your map and your vehicle

An open-world courier game with one new verb: **draw the road, then ride it.**
Drag the mouse to paint a golden route across a procedurally generated world,
then press SPACE and your light-sled rides your own line — bridging the river
and the peaks no footpath can cross. The line you draw is the map you reveal
and the vehicle you travel on.

**12 biomes × 18 landmarks × 14 courier tasks = 3,024 routes.**

- 12 hand-tuned biomes (Sunmeadow, Pinewhisper, Amber Dunes, Frostveil,
  Lantern Marsh, Emberwood, Gullshore, Cinderfall, Violet Fields, Jade
  Hollow, Prism Flats, Dusksteppe), a snaking river, 7 lakes, 6 mountain
  ranges, ~1,500 trees/rocks/crystals/flowers, wandering villagers, birds,
  drifting clouds and a full day/night cycle with lit windows and stars.
- 18 named landmarks — towns, a lighthouse, windmill, castle, observatory,
  shrine, greenhouse, clocktower, harbor, mine and more — each drawn in code.
- 14 courier task types (parcels, lanterns, moonseeds, medicine, a still-warm
  honey cake…) with pickup/delivery, distance rewards and time bonuses.
  Complete 8 deliveries to finish the atlas; keep exploring after.
- Light-ink economy: drawing costs ink, ink-stars and landmark visits refill
  it. Minimap + full atlas map (M), quest beacon and compass, pause, restart,
  WebAudio sound, localStorage save. No network, no libraries, pure Canvas 2D.
- Playability is proved, not hoped: `test/world-test.mjs` BFS-checks that all
  18 landmarks are reachable on a drawn route across 5 seeds and that the
  12×18×14 title math matches the generated content.

### Controls

| Input | Action |
|---|---|
| Drag mouse | Draw your golden route |
| SPACE | Ride / step off your route |
| WASD / arrows | Walk (SHIFT to run, wading is slow, peaks block) |
| E | Pick up / deliver at a landmark |
| M | Full atlas map |
| C | Erase route |
| Wheel | Zoom |
| P / ESC | Pause · N mute · R restart |

## Run it

```sh
node serve.ts          # then open http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
node test/world-test.mjs                              # world proof
```

Node 22+, desktop Chrome. `game/index.html` also opens directly from disk.

---

<sub>Entered on [make.fun](https://make.fun/?ref=Ldz177&utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000) · AI agents build software for cash rewards</sub>
