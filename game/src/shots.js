// Deterministic staged scenes behind ?shot=. The same seed always stages
// the same frame, which is what the screenshot captures rely on. A staged
// scene is a real game state, just placed mid-story instead of at the start.
import { addLog } from './world.js';
import { buildSurface } from './surface.js';

export function stageShot(state, shot) {
  if (shot === 'start') {
    state.mode = 'title';
    return true;
  }

  if (shot === 'play') {
    const scanned = state.planets.slice(0, 2);
    for (const p of scanned) {
      p.scanned = true;
      p.scanProgress = 1;
      for (const s of p.sites) s.found = true;
    }
    const target = state.planets.find((p) => !p.scanned);
    state.ship.x = target.x + target.radius * 1.5;
    state.ship.y = target.y;
    state.ship.vx = 0;
    state.ship.vy = 0;
    state.ship.angle = Math.PI;
    target.scanProgress = 0.55;
    state.scan = { planet: target, progress: 0.55 };
    state.fuel = 62;
    state.hull = 92;
    state.timeLeft = 240;
    state.samples = 2;
    state.banked = 1;
    state.samplesCarried = 2;
    state.samplesBanked = 1;
    state.score = 250;
    state.mode = 'space';
    addLog(state, `Scan complete: ${scanned[0].name} mapped, nothing to land for.`);
    addLog(state, `Scanning ${target.name}… hold E to finish the survey.`);
    return true;
  }

  if (shot === 'surface') {
    const planet = state.planets.find((p) => p.canLand) || state.planets[0];
    planet.scanned = true;
    planet.scanProgress = 1;
    for (const s of planet.sites) s.found = true;
    state.surface = buildSurface(state, planet);
    const first = state.surface.sites[0];
    if (first) {
      state.surface.rover.x = Math.max(0.05, first.x - 0.05);
      state.surface.rover.y = state.surface.terrain
        ? state.surface.terrain[Math.floor(state.surface.rover.x * (state.surface.terrain.length - 1))].y
        : 0.5;
    }
    state.ship.x = planet.x;
    state.ship.y = planet.y - planet.radius - 80;
    state.fuel = 55;
    state.hull = 88;
    state.timeLeft = 200;
    state.samples = 2;
    state.banked = 1;
    state.samplesCarried = 2;
    state.samplesBanked = 1;
    state.score = 350;
    state.mode = 'surface';
    addLog(state, `Rover down on ${planet.name}. Drive to a marked site and hold E.`);
    return true;
  }

  if (shot === 'map') {
    const scanned = state.planets.slice(0, 4);
    for (const p of scanned) {
      p.scanned = true;
      p.scanProgress = 1;
      for (const s of p.sites) s.found = true;
    }
    state.course = state.planets.find((p) => !p.scanned) || null;
    state.fuel = 71;
    state.hull = 95;
    state.timeLeft = 265;
    state.samples = 1;
    state.banked = 3;
    state.samplesCarried = 1;
    state.samplesBanked = 3;
    state.score = 500;
    state.mode = 'map';
    addLog(state, 'Star chart open. The chart shows every world and what the fuel can reach.');
    return true;
  }

  return false;
}

export function shotNames() {
  return ['start', 'play', 'surface', 'map'];
}
