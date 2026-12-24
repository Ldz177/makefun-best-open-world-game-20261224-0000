// World proof: generated content matches the title math and every landmark
// is reachable on a drawn route, across several seeds.
import { generateWorld, validateWorld, allTasks } from '../game/src/world.js';

let failed = false;
for (const seed of [20261224, 1, 42, 777, 31337]) {
  const world = generateWorld(seed);
  const v = validateWorld(world);
  const tasks = allTasks(world);
  const checks = [
    ['12 biomes', v.biomes === 12],
    ['18 landmarks', v.landmarks === 18],
    ['14 task types', v.taskTypes === 14],
    ['12x18x14 = 3024 routes', v.routes === 3024],
    ['all landmarks route-reachable', v.routeReachable === 18],
    ['task pairs = 14x18x17', tasks.length === 14 * 18 * 17],
    ['unique landmark names', new Set(world.landmarks.map((L) => L.name)).size === 18],
    ['ink stars present', v.stars > 40],
  ];
  const bad = checks.filter(([, ok]) => !ok).map(([name]) => name);
  console.log(
    `seed ${seed}: biomes=${v.biomes} landmarks=${v.landmarks} tasks=${v.taskTypes} ` +
    `routes=${v.routes} foot=${v.footReachable}/18 route=${v.routeReachable}/18 ` +
    `stars=${v.stars} trees=${v.trees} ${bad.length ? 'FAIL: ' + bad.join(', ') : 'OK'}`,
  );
  if (bad.length) failed = true;
}
if (failed) process.exit(1);
console.log('All world checks passed: 12 x 18 x 14 = 3,024 routes, every landmark reachable by drawn route.');
