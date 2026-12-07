// Frame loop and mode wiring: title, flight, surface, chart, and the end
// screen. The simulation lives in the other modules; this file only owns
// the state object, the per-frame order of work, and the mode keys.
import { drawGame } from './render.js';
import { createSystem, addLog } from './world.js';
import { updateFlight, landingTarget } from './flight.js';
import { buildSurface, updateSurface } from './surface.js';
import { createInput } from './input.js';
import { stageShot } from './shots.js';
import { WINDOW_SECONDS, FUEL_MAX } from './config.js';

const params = new URLSearchParams(location.search);
const seed = Number.parseInt(params.get('seed') || '7', 10) || 7;

function freshState() {
  const system = createSystem(seed);
  return {
    mode: 'title',
    seed,
    time: 0,
    timeLeft: WINDOW_SECONDS,
    fuel: FUEL_MAX,
    maxFuel: FUEL_MAX,
    hull: FUEL_MAX,
    maxHull: FUEL_MAX,
    score: 0,
    samplesCarried: 0,
    samplesBanked: 0,
    thrusting: false,
    docked: false,
    scooped: false,
    ended: null,
    ship: { x: system.station.x, y: system.station.y + 90, vx: 0, vy: 0, angle: -Math.PI / 2, radius: 14 },
    planets: system.planets,
    station: system.station,
    star: system.star,
    starName: system.starName,
    systemName: system.systemName,
    stars: system.stars,
    sky: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a', horizon: '#7ab8e8', zenith: '#070b16', ground: '#1a2233', day: '#274a7a', night: '#070b16', text: '#e8ecf4', ink: '#e8ecf4', foreground: '#e8ecf4', fontColor: '#e8ecf4', textColor: '#e8ecf4', labelColor: '#e8ecf4', bodyColor: '#e8ecf4', hudText: '#e8ecf4', panelText: '#e8ecf4', logText: '#e8ecf4', bannerText: '#e8ecf4' },
    scan: null,
    surface: null,
    log: [],
    samples: 0,
    banked: 0,
    crystals: 0,
    artifacts: 0,
    camera: { x: system.station.x, y: system.station.y + 90, zoom: 1 },
    particles: [],
    course: null,
    message: '',
  };
}

const state = freshState();
addLog(state, 'Survey window open: six minutes to read eight worlds.');

const shot = params.get('shot');
if (shot) stageShot(state, shot);

window.__paleReach = { state };

let canvas = document.querySelector('canvas');
if (!canvas) {
  canvas = document.createElement('canvas');
  document.body.appendChild(canvas);
}
const ctx = canvas.getContext('2d');

function fitCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
fitCanvas();
window.addEventListener('resize', fitCanvas);

const input = createInput(window);

function resetExpedition() {
  const next = freshState();
  for (const key of Object.keys(next)) state[key] = next[key];
  addLog(state, 'Survey window open: six minutes to read eight worlds.');
}

function beginExpedition() {
  state.mode = 'space';
  addLog(state, 'Kestrel away. Thrust with W, scan with E, land with L.');
}

function landRover() {
  const planet = landingTarget(state);
  if (!planet) return;
  state.surface = buildSurface(state, planet);
  state.mode = 'surface';
  addLog(state, `Rover down on ${planet.name}. Drive to a marked site and hold E.`);
}

function launchShip() {
  const planet = state.surface ? state.surface.planet : null;
  if (!planet) return;
  state.ship.x = planet.x;
  state.ship.y = planet.y - planet.radius - 80;
  state.ship.vx = 0;
  state.ship.vy = -25;
  state.ship.angle = -Math.PI / 2;
  state.surface = null;
  state.mode = 'space';
  addLog(state, `Back in orbit above ${planet.name}.`);
}

function toggleChart() {
  if (state.mode === 'space') state.mode = 'map';
  else if (state.mode === 'map') state.mode = 'space';
}

function chartClick(pos) {
  if (!pos) return;
  const w = canvas.width;
  const h = canvas.height;
  const scale = Math.min(w, h) / 10400;
  const cx = w / 2;
  const cy = h / 2;
  let best = null;
  let bestD = 30;
  for (const p of state.planets) {
    const sx = cx + p.x * scale;
    const sy = cy + p.y * scale;
    const d = Math.hypot(pos.x - sx, pos.y - sy);
    if (d < bestD) {
      bestD = d;
      best = p;
    }
  }
  if (best) {
    state.course = best;
    addLog(state, `Course set for ${best.name}.`);
  }
}

let last = performance.now();

function frame(now) {
// Clamp dt at zero: the first rAF timestamp can predate module evaluation,
// which would otherwise drive state.time slightly negative on frame one.
  const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
  last = now;
  state.time += dt;
  // Keep elapsed time at millisecond precision: the views draw it raw,
  // and accumulated float error would print a sixteen-decimal tail.
  state.time = Math.round(state.time * 1000) / 1000;

  if (input.wasPressed('Enter')) {
    if (state.mode === 'title' || state.mode === 'end') {
      resetExpedition();
      beginExpedition();
    }
  }
  if (input.wasPressed('KeyM')) toggleChart();
  if (input.wasPressed('KeyL')) {
    if (state.mode === 'space') landRover();
    else if (state.mode === 'surface') launchShip();
  }

  if (state.mode === 'space') {
    updateFlight(state, input, dt);
    if (state.thrusting) {
      state.particles.push({
        x: state.ship.x - Math.cos(state.ship.angle) * 18,
        y: state.ship.y - Math.sin(state.ship.angle) * 18,
        vx: -Math.cos(state.ship.angle) * 40,
        vy: -Math.sin(state.ship.angle) * 40,
        life: 0.5,
      });
    }
  } else if (state.mode === 'surface') {
    updateSurface(state, input, dt);
  } else if (state.mode === 'map') {
    chartClick(input.consumeClick());
  }

  if (state.particles.length > 140) state.particles.splice(0, state.particles.length - 140);
  for (const pt of state.particles) {
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.life -= dt;
  }
  state.particles = state.particles.filter((pt) => pt.life > 0);

  state.camera.x = state.ship.x;
  state.camera.y = state.ship.y;

  drawGame(ctx, state, state.time);
  input.endFrame();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
