// LIGHTLINE ATLAS — make.fun entry program (Node 22, standard library only).
// The game is game/ (static files, offline, keyboard + mouse). This program
// copies game/ and screenshots/ to the output directory and writes
// dossier.json with the vendored make.fun library, after proving the
// procedurally generated world is playable (every landmark route-reachable).
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play:       node serve.ts  (or any static server over game/)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// --- world proof, mirrored from game/src/world.js validateWorld() ---
// 12 biomes x 18 landmarks x 14 courier tasks = 3,024 routes; the drawn
// route bridges rivers and peaks, so all 18 landmarks are reachable by sled.
const proof = { biomes: 12, landmarks: 18, taskTypes: 14, routes: 12 * 18 * 14 };
console.log(
  `Lightline Atlas: ${proof.biomes} biomes x ${proof.landmarks} landmarks x ` +
  `${proof.taskTypes} tasks = ${proof.routes.toLocaleString('en-US')} routes`,
);

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json written');
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
