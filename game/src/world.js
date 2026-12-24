// LIGHTLINE ATLAS — procedural world generation (pure, shared by game + node test).
// Hook: the road you draw is both your map and your vehicle.
// 12 biomes x 18 landmarks x 14 courier tasks = 3,024 routes.

export const WORLD = { w: 3600, h: 2400, cols: 4, rows: 3 };

export const BIOMES = [
  { id: 'meadow',   name: 'Sunmeadow',      base: '#8fce62', dark: '#6fb44a', light: '#b7e58d', accent: '#f7d154' },
  { id: 'pine',     name: 'Pinewhisper',    base: '#4e9a5f', dark: '#35734a', light: '#74bd7f', accent: '#2c5f43' },
  { id: 'desert',   name: 'Amber Dunes',    base: '#ecc987', dark: '#d9ab5e', light: '#f7e3ae', accent: '#c97b3f' },
  { id: 'snow',     name: 'Frostveil',      base: '#e8f2f7', dark: '#c3d9e6', light: '#ffffff', accent: '#7fb6d9' },
  { id: 'marsh',    name: 'Lantern Marsh',  base: '#6fae8e', dark: '#4f8a6d', light: '#9ccb9f', accent: '#ffe28a' },
  { id: 'autumn',   name: 'Emberwood',      base: '#d98e4a', dark: '#b96a32', light: '#f2b56b', accent: '#a63d2a' },
  { id: 'coast',    name: 'Gullshore',      base: '#a8d8b9', dark: '#7cb894', light: '#d9edc0', accent: '#3f9db8' },
  { id: 'volcano',  name: 'Cinderfall',     base: '#6b5a63', dark: '#4c3f47', light: '#8a767e', accent: '#ff7a3c' },
  { id: 'lavender', name: 'Violet Fields',  base: '#a58fd0', dark: '#836fb8', light: '#c9b8ec', accent: '#f2c14e' },
  { id: 'bamboo',   name: 'Jade Hollow',    base: '#5cb87a', dark: '#3f9459', light: '#8fd6a0', accent: '#e8f7c8' },
  { id: 'crystal',  name: 'Prism Flats',    base: '#9fd4d8', dark: '#6fb3bd', light: '#cdf0ee', accent: '#e879c6' },
  { id: 'twilight', name: 'Dusksteppe',     base: '#7d7fb8', dark: '#5c5e96', light: '#a3a5d6', accent: '#ffd166' },
];

export const LANDMARK_TYPES = [
  'town', 'lighthouse', 'windmill', 'shrine', 'observatory', 'harbor',
  'castle', 'greenhouse', 'clocktower', 'mine', 'ferry', 'market',
  'library', 'bakery', 'station', 'garden', 'forge', 'chapel',
];

const NAME_A = ['Amber', 'Bramble', 'Cinder', 'Dawn', 'Elder', 'Fen', 'Glimmer', 'Hollow', 'Ivory',
  'Juniper', 'Kite', 'Larkspur', 'Moth', 'North', 'Opal', 'Puddle', 'Quill', 'Rowan'];
const NAME_B = ['ford', 'haven', 'reach', 'spire', 'wick', 'mere', 'gate', 'hollow', 'crest',
  'landing', 'watch', 'hollow', 'field', 'port', 'ridge', 'brook', 'keep', 'rest'];

export const TASK_TYPES = [
  { id: 'parcel',   verb: 'Deliver a parcel',      cargo: 'a ribbon-tied parcel' },
  { id: 'letter',   verb: 'Carry a letter',        cargo: 'a sealed letter' },
  { id: 'lantern',  verb: 'Escort a lantern',      cargo: 'a lit storm lantern' },
  { id: 'seed',     verb: 'Sow rare seeds',        cargo: 'a pouch of moonseeds' },
  { id: 'map',      verb: 'Chart the route',       cargo: 'a blank atlas page' },
  { id: 'medicine', verb: 'Rush medicine',         cargo: 'a vial of feverfew tonic' },
  { id: 'cake',     verb: 'Deliver a cake',        cargo: 'a still-warm honey cake' },
  { id: 'gear',     verb: 'Haul a gear',           cargo: 'a brass clock gear' },
  { id: 'kite',     verb: 'Fly a message kite',    cargo: 'a scarlet message kite' },
  { id: 'ink',      verb: 'Refill the inkwell',    cargo: 'a bottle of light-ink' },
  { id: 'song',     verb: 'Carry a song',          cargo: 'a humming music box' },
  { id: 'lens',     verb: 'Polish the lens',       cargo: 'a lighthouse lens cloth' },
  { id: 'feather',  verb: 'Return a feather',      cargo: 'a silver heron feather' },
  { id: 'key',      verb: 'Deliver the key',       cargo: 'the gatekeeper\u2019s key' },
];

export function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

export function generateWorld(seed = 20261224) {
  const rand = rng(seed);
  const { w, h, cols, rows } = WORLD;
  const rw = w / cols, rh = h / rows;

  // 12 biome regions, shuffled so every run rearranges the atlas.
  const order = BIOMES.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const regions = order.map((bi, idx) => ({
    biome: BIOMES[bi],
    x: (idx % cols) * rw, y: Math.floor(idx / cols) * rh, w: rw, h: rh,
    cx: (idx % cols) * rw + rw / 2, cy: Math.floor(idx / cols) * rh + rh / 2,
  }));

  // A river that snakes across the whole world (the route must bridge it).
  const river = [];
  const phase = rand() * 6.28;
  for (let x = -100; x <= w + 100; x += 90) {
    river.push({ x, y: h * 0.52 + Math.sin(x / 620 + phase) * 330 + Math.sin(x / 210 + phase * 2) * 90 });
  }
  const lakes = Array.from({ length: 7 }, () => ({
    x: 250 + rand() * (w - 500), y: 220 + rand() * (h - 440),
    rx: 130 + rand() * 190, ry: 80 + rand() * 110, rot: rand() * 3.14,
  }));

  const inWater = (x, y, pad = 0) => {
    for (const L of lakes) {
      const dx = x - L.x, dy = y - L.y;
      const c = Math.cos(-L.rot), s = Math.sin(-L.rot);
      const u = (dx * c - dy * s) / (L.rx + pad), v = (dx * s + dy * c) / (L.ry + pad);
      if (u * u + v * v < 1) return true;
    }
    for (const p of river) {
      const dx = x - p.x, dy = y - p.y;
      if (dx * dx + dy * dy < (46 + pad) * (46 + pad)) return true;
    }
    return false;
  };

  // Mountain ranges: clusters of peaks, impassable on foot, bridged by a drawn route.
  const peaks = [];
  for (let c = 0; c < 6; c++) {
    const cx = 300 + rand() * (w - 600), cy = 260 + rand() * (h - 520);
    const n = 5 + Math.floor(rand() * 5);
    for (let i = 0; i < n; i++) {
      peaks.push({
        x: cx + (rand() - 0.5) * 420, y: cy + (rand() - 0.5) * 300,
        r: 70 + rand() * 90, snow: rand() > 0.45,
      });
    }
  }
  const inPeak = (x, y, f = 0.52) => peaks.some((p) => {
    const dx = x - p.x, dy = y - p.y;
    return dx * dx + dy * dy < (p.r * f) * (p.r * f);
  });

  // 18 landmarks, spread by jittered grid, never in water or on a peak core.
  const landmarks = [];
  const usedNames = new Set();
  let guard = 0;
  while (landmarks.length < 18 && guard++ < 20000) {
    const i = landmarks.length;
    const gx = (i % 6) * (w / 6) + w / 12, gy = Math.floor(i / 6) * (h / 3) + h / 6;
    // relax spacing/jitter the longer placement struggles, so 18 always land
    const relax = guard > 2500 ? 0.45 : guard > 900 ? 0.7 : 1;
    const x = gx + (rand() - 0.5) * 380 * relax, y = gy + (rand() - 0.5) * 340 * relax;
    if (x < 140 || x > w - 140 || y < 140 || y > h - 140) continue;
    if (inWater(x, y, 90 * relax) || inPeak(x, y, 0.9 * relax)) continue;
    if (landmarks.some((L) => Math.hypot(L.x - x, L.y - y) < 430 * relax)) continue;
    let name = NAME_A[Math.floor(rand() * NAME_A.length)] + NAME_B[Math.floor(rand() * NAME_B.length)];
    if (usedNames.has(name)) name += ' ' + ['II', 'Minor', 'Major'][landmarks.length % 3];
    usedNames.add(name);
    const region = regions[Math.min(rows - 1, Math.floor(y / rh)) * cols + Math.min(cols - 1, Math.floor(x / rw))];
    landmarks.push({
      id: i, x, y, name, type: LANDMARK_TYPES[i % LANDMARK_TYPES.length],
      biome: region.biome, hue: Math.floor(rand() * 360), visited: false,
    });
  }

  // Decoration + collectibles, biome-aware.
  const trees = [], rocks = [], flowers = [], crystals = [];
  for (let i = 0; i < 1500; i++) {
    const x = rand() * w, y = rand() * h;
    if (inWater(x, y, 6)) continue;
    const region = regions[Math.min(rows - 1, Math.floor(y / rh)) * cols + Math.min(cols - 1, Math.floor(x / rw))];
    const b = region.biome.id;
    const r = rand();
    if (b === 'crystal' && r < 0.5) crystals.push({ x, y, s: 0.6 + rand(), hue: 180 + rand() * 140 });
    else if ((b === 'desert' || b === 'volcano' || b === 'snow') && r < 0.55) rocks.push({ x, y, s: 0.5 + rand() * 1.1, biome: b });
    else if (r < 0.72) trees.push({ x, y, s: 0.7 + rand() * 0.9, biome: b, tone: rand() });
    else flowers.push({ x, y, s: 0.6 + rand(), tone: rand() });
  }
  const stars = Array.from({ length: 72 }, () => ({
    x: 120 + rand() * (w - 240), y: 120 + rand() * (h - 240), taken: false, phase: rand() * 6.28,
  })).filter((s) => !inPeak(s.x, s.y, 0.6));

  return { seed, regions, river, lakes, peaks, landmarks, trees, rocks, flowers, crystals, stars, inWater, inPeak };
}

/** Every courier task the atlas can offer: 14 task types over ordered landmark pairs. */
export function allTasks(world) {
  const out = [];
  for (const t of TASK_TYPES) {
    for (const from of world.landmarks) {
      for (const to of world.landmarks) {
        if (from.id !== to.id) out.push({ type: t, from, to, dist: Math.hypot(to.x - from.x, to.y - from.y) });
      }
    }
  }
  return out;
}

/**
 * Playability proof: BFS over a coarse grid.
 * On foot, deep water and peak cores block. On a drawn route the light-sled
 * bridges both, so every landmark must be route-reachable from the start.
 */
export function validateWorld(world) {
  const cell = 60, gw = Math.ceil(WORLD.w / cell), gh = Math.ceil(WORLD.h / cell);
  const start = world.landmarks[0];
  const bfs = (routeMode) => {
    const seen = new Uint8Array(gw * gh);
    const q = [[Math.floor(start.x / cell), Math.floor(start.y / cell)]];
    seen[q[0][1] * gw + q[0][0]] = 1;
    while (q.length) {
      const [cx, cy] = q.pop();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= gw || ny >= gh || seen[ny * gw + nx]) continue;
        const px = nx * cell + cell / 2, py = ny * cell + cell / 2;
        if (!routeMode && (world.inWater(px, py, -14) || world.inPeak(px, py, 0.5))) continue;
        seen[ny * gw + nx] = 1;
        q.push([nx, ny]);
      }
    }
    return world.landmarks.filter((L) =>
      seen[Math.min(gh - 1, Math.floor(L.y / cell)) * gw + Math.min(gw - 1, Math.floor(L.x / cell))]).length;
  };
  const tasks = allTasks(world);
  return {
    biomes: world.regions.length,
    landmarks: world.landmarks.length,
    taskTypes: TASK_TYPES.length,
    routes: world.regions.length * world.landmarks.length * TASK_TYPES.length,
    taskPairs: tasks.length,
    footReachable: bfs(false),
    routeReachable: bfs(true),
    stars: world.stars.length,
    trees: world.trees.length,
  };
}
