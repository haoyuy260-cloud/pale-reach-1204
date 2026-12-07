// Thrust-and-drift flight, scanning, scooping, docking, and landing checks.
// The ship never stops unless the pilot brakes it: every burn is a
// decision, because fuel is the distance the rest of the route can cover.
import {
  SHIP_ACCEL,
  SHIP_TURN_RATE,
  SHIP_BRAKE,
  SHIP_RADIUS,
  THRUST_BURN,
  FUEL_MAX,
  SCAN_SECONDS,
  SCAN_RANGE,
  LAND_RANGE,
  LAND_SPEED_MAX,
  DOCK_RANGE,
  DOCK_SPEED_MAX,
  SCOOP_INNER,
  SCOOP_OUTER,
  SCOOP_RATE,
} from './config.js';
import { addLog, describePlanet, discoveryText, allScanned } from './world.js';

export function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function shipSpeed(ship) {
  return Math.hypot(ship.vx, ship.vy);
}

export function nearestPlanet(state) {
  let best = null;
  let bestD = Infinity;
  for (const p of state.planets) {
    const d = distance(state.ship, p) - p.radius;
    if (d < bestD) {
      bestD = d;
      best = p;
    }
  }
  return { planet: best, gap: bestD };
}

export function updatePlanets(state, dt) {
  for (const p of state.planets) {
    p.angle += p.orbitSpeed * dt;
    p.x = Math.cos(p.angle) * p.orbitRadius;
    p.y = Math.sin(p.angle) * p.orbitRadius;
  }
}

export function updateFlight(state, input, dt) {
  const ship = state.ship;
  updatePlanets(state, dt);
  state.timeLeft -= dt;

  if (input.isDown('KeyA') || input.isDown('ArrowLeft')) ship.angle -= SHIP_TURN_RATE * dt;
  if (input.isDown('KeyD') || input.isDown('ArrowRight')) ship.angle += SHIP_TURN_RATE * dt;

  const thrusting = (input.isDown('KeyW') || input.isDown('ArrowUp')) && state.fuel > 0;
  if (thrusting) {
    ship.vx += Math.cos(ship.angle) * SHIP_ACCEL * dt;
    ship.vy += Math.sin(ship.angle) * SHIP_ACCEL * dt;
    state.fuel = Math.max(0, state.fuel - THRUST_BURN * dt);
    state.thrusting = true;
  } else {
    state.thrusting = false;
  }

  if (input.isDown('KeyS') || input.isDown('ArrowDown')) {
    const sp = shipSpeed(ship);
    if (sp > 0) {
      const cut = Math.min(sp, SHIP_BRAKE * SHIP_ACCEL * dt);
      ship.vx -= (ship.vx / sp) * cut;
      ship.vy -= (ship.vy / sp) * cut;
    }
  }

  ship.x += ship.vx * dt;
  ship.y += ship.vy * dt;

  // Keep the ship inside the charted system instead of losing it to the void.
  const far = Math.hypot(ship.x, ship.y);
  if (far > 6400) {
    ship.x *= 6400 / far;
    ship.y *= 6400 / far;
    ship.vx *= -0.4;
    ship.vy *= -0.4;
  }

  updateScan(state, input, dt);
  updateScoop(state, dt);

  // Docking is a deliberate tap of E beside the station, slow and close.
  if (input.wasPressed('KeyE')) {
    const d = distance(ship, state.station);
    if (d < DOCK_RANGE && shipSpeed(ship) < DOCK_SPEED_MAX) dock(state);
  }

  if (state.timeLeft <= 0 && state.mode === 'space') {
    state.timeLeft = 0;
    state.ended = 'window';
    state.mode = 'end';
    addLog(state, 'The window closed. The Kestrel comes home.');
  }
}

export function updateScan(state, input, dt) {
  const ship = state.ship;
  const { planet, gap } = nearestPlanet(state);
  if (!planet || planet.scanned || gap > planet.radius * SCAN_RANGE) {
    state.scan = null;
    return;
  }
  if (input.isDown('KeyE')) {
    planet.scanProgress = Math.min(1, planet.scanProgress + dt / SCAN_SECONDS);
    state.scan = { planet, progress: planet.scanProgress };
    if (planet.scanProgress >= 1) {
      planet.scanned = true;
      state.scan = null;
      state.score += 25;
      addLog(state, discoveryText(planet));
      if (planet.sites.length > 0) {
        for (const s of planet.sites) s.found = true;
      }
    }
  } else {
    state.scan = { planet, progress: planet.scanProgress };
  }
}

export function updateScoop(state, dt) {
  const giant = state.planets.find((p) => p.type === 'giant');
  if (!giant) return;
  const d = distance(state.ship, giant);
  if (d > giant.radius * SCOOP_INNER && d < giant.radius * SCOOP_OUTER && state.fuel < FUEL_MAX) {
    state.fuel = Math.min(FUEL_MAX, state.fuel + SCOOP_RATE * dt);
    if (!state.scooped) {
      state.scooped = true;
      addLog(state, `Skimming ${giant.name}: hydrogen coming aboard.`);
    }
  }
}

export function dock(state) {
  const banked = state.samplesCarried || 0;
  state.samplesBanked += banked;
  state.samplesCarried = 0;
  state.samples = 0;
  state.banked = state.samplesBanked;
  state.score += banked * 50;
  state.fuel = FUEL_MAX;
  state.docked = true;
  addLog(state, `Docked at ${state.station.name}: ${banked} sample${banked === 1 ? '' : 's'} banked, tanks full.`);
  if (allScanned(state)) {
    state.ended = 'complete';
    state.mode = 'end';
    addLog(state, 'Every world surveyed. Expedition complete.');
  }
}

export function landingTarget(state) {
  const { planet, gap } = nearestPlanet(state);
  if (!planet || !planet.canLand || !planet.scanned) return null;
  if (gap > planet.radius * LAND_RANGE) return null;
  if (shipSpeed(state.ship) > LAND_SPEED_MAX) return null;
  return planet;
}

export function describeTarget(planet) {
  return describePlanet(planet);
}

export function shipState(ship) {
  return { x: ship.x, y: ship.y, vx: ship.vx, vy: ship.vy, angle: ship.angle };
}

export { SHIP_RADIUS };
