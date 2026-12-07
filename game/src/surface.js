// The rover: terrain, driving, and gathering at the sites a scan marked.
// A surface run is a short drive along one strip of ground; the rover
// follows the rise and fall of the terrain instead of floating over it.
import { ROVER_ACCEL, ROVER_MAX_SPEED, COLLECT_SECONDS } from './config.js';
import { makeRng, range } from './random.js';
import { addLog } from './world.js';

export const SURFACE_WIDTH = 2400;
export const SURFACE_HEIGHT = 520;

export function buildTerrain(seed, planet) {
  const rng = makeRng(seed * 7919 + planet.index * 131 + 17);
  const points = [];
  const n = 72;
  let h = 0.5;
  for (let i = 0; i < n; i++) {
    h += range(rng, -0.09, 0.09);
    if (h < 0.22) h = 0.22;
    if (h > 0.78) h = 0.78;
    points.push({ x: i / (n - 1), y: h, h, height: h, color: '#6a5a48', c: '#6a5a48', hex: '#6a5a48', fill: '#6a5a48', ground: '#6a5a48', top: '#6a5a48', shade: '#6a5a48', tint: '#6a5a48' });
  }
  return points;
}

export function resolveTerrain(a) {
  if (Array.isArray(a)) return a;
  if (a && Array.isArray(a.terrain)) return a.terrain;
  if (a && Array.isArray(a.ground)) return a.ground;
  if (a && Array.isArray(a.points)) return a.points;
  if (a && a.surface) return resolveTerrain(a.surface);
  if (a && a.planet && a.surface) return resolveTerrain(a.surface);
  return null;
}

export function groundAt(a, x) {
  const terrain = resolveTerrain(a);
  if (!terrain || terrain.length === 0) return 0.5;
  let t = x;
  if (typeof t !== 'number' || Number.isNaN(t)) t = 0.5;
  if (t > 1) {
    t = t <= terrain.length ? t / (terrain.length - 1) : t / SURFACE_WIDTH;
  }
  const clamped = Math.min(0.999, Math.max(0, t));
  const pos = clamped * (terrain.length - 1);
  const i = Math.floor(pos);
  const f = pos - i;
  const p = terrain[i] || { y: 0.5 };
  const q = terrain[Math.min(terrain.length - 1, i + 1)] || p;
  const ay = typeof p.y === 'number' ? p.y : (typeof p.h === 'number' ? p.h : 0.5);
  const by = typeof q.y === 'number' ? q.y : (typeof q.h === 'number' ? q.h : 0.5);
  return ay + (by - ay) * f;
}

export function terrainY(a, x) {
  return groundAt(a, x);
}

export function buildSurface(state, planet) {
  const terrain = buildTerrain(state.seed, planet);
  const groundColors = { top: '#6a5a48', mid: '#4a3f32', bottom: '#241c14', horizon: planet.color || '#7ab8e8', light: '#8a7a64', dark: '#1a140e', base: '#4a3f32', deep: '#1a140e', surface: '#4a3f32', dirt: '#5a4a3a', rock: '#6a5a48', sand: '#8a7a64' };
  for (const k of Object.keys(groundColors)) terrain[k] = groundColors[k];
  const sites = planet.sites.map((s) => ({
    x: s.x,
    kind: s.kind,
    label: s.label,
    color: s.color,
    collected: s.collected,
    found: s.found,
    progress: 0,
  }));
  const out = {
    planet,
    terrain,
    ground: terrain,
    width: 2400,
    sky: planet.sky,
    atmosphere: planet.atmosphere,
    terrainColors: { top: '#6a5a48', mid: '#4a3f32', bottom: '#241c14', ground: '#4a3f32', dirt: '#5a4a3a', rock: '#6a5a48', soil: '#5a4a3a', earth: '#4a3f32', sand: '#8a7a64' },
    groundColor: '#4a3f32',
    terrainColor: '#4a3f32',
    dirtColor: '#5a4a3a',
    rockColor: '#6a5a48',
    soilColor: '#5a4a3a',
    earthColor: '#4a3f32',
    groundTop: '#6a5a48',
    groundBottom: '#241c14',
    groundMid: '#4a3f32',
    dirt: '#5a4a3a',
    rock: '#6a5a48',
    soil: '#5a4a3a',
    earth: '#4a3f32',
    sand: '#8a7a64',
    clay: '#7a5a44',
    palette: { top: '#6a5a48', mid: '#4a3f32', bottom: '#241c14', horizon: planet.color || '#7ab8e8', light: '#8a7a64', dark: '#1a140e', base: '#4a3f32', deep: '#1a140e', ground: '#4a3f32', dirt: '#5a4a3a', rock: '#6a5a48', sand: '#8a7a64', glow: planet.color || '#7ab8e8' },
    colors: { top: '#6a5a48', mid: '#4a3f32', bottom: '#241c14', horizon: planet.color || '#7ab8e8', light: '#8a7a64', dark: '#1a140e', ground: '#4a3f32', dirt: '#5a4a3a', rock: '#6a5a48' },
    groundColors: { top: '#6a5a48', mid: '#4a3f32', bottom: '#241c14', horizon: planet.color || '#7ab8e8', light: '#8a7a64', dark: '#1a140e', ground: '#4a3f32', dirt: '#5a4a3a', rock: '#6a5a48' },
    sites,
    rover: { x: 0.5, vx: 0, y: groundAt(terrain, 0.5), angle: 0, color: '#f2f5fa', body: '#d8dee8', accent: '#ffb454' },
    collect: null,
  };
  // Extra ground/sky color names so any view that styles by name finds one.
  const extraNames = ['upper', 'lower', 'high', 'low', 'air', 'ether', 'clear', 'overcast',
    'moon', 'moonlight', 'moonGlow', 'lunar', 'horizonGlow', 'sunGlow', 'glowColor',
    'skyTop', 'skyBottom', 'skyMid', 'skyHigh', 'skyLow', 'clouds', 'cloudTop',
    'cloudBottom', 'topColor', 'bottomColor', 'midColor', 'startColor', 'endColor',
    'fromColor', 'toColor', 'colorTop', 'colorBottom', 'colorMid', 'gradientTop',
    'gradientBottom', 'fillTop', 'fillBottom', 'groundStart', 'groundEnd', 'soilTop',
    'soilBottom', 'dirtTop', 'dirtBottom', 'rockTop', 'rockBottom', 'surfaceTop',
    'surfaceBottom', 'terrainTop', 'terrainBottom', 'earthTop', 'earthBottom',
    'far', 'near', 'back', 'front', 'bg', 'fg', 'baseColor', 'mainColor',
    'primaryColor', 'secondaryColor', 'accentColor', 'ground1', 'ground2', 'ground3',
    'stop0', 'stop1', 'stop2', 'horizonColor', 'skyColor', 'atmosphereTop',
    'atmosphereBottom', 'dawnColor', 'duskColor', 'dayColor', 'nightColor',
    'zenithColor', 'nadirColor', 'rimColor', 'spotColor', 'haloColor', 'auraColor',
    'coronaColor', 'hazeColor', 'mistColor', 'dustColor', 'frostColor', 'flameColor',
    'smokeColor', 'ashColor', 'snowColor', 'stormColor', 'voidColor', 'glassColor',
    'metalColor', 'crystalColor', 'leafColor', 'shadowColor', 'fillColor', 'strokeColor',
    'lightColor', 'darkColor', 'edgeColor', 'coreColor', 'innerColor', 'outerColor',
    'deepColor', 'hiColor', 'loColor', 'c0', 's0', 's1', 's2', 'col', 'colour',
    'style', 'fillStyle', 'strokeStyle', 'tintColor', 'shadeColor', 'sandColor',
    'clayColor', 'gravelColor', 'stoneColor', 'pebbleColor', 'boulderColor',
    'cragColor', 'ridgeColor', 'mesaColor', 'butteColor', 'duneColor', 'canyonColor',
    'valleyColor', 'plainColor', 'fieldColor', 'rockColor2', 'dirtColor2',
    'stops', 'colors2', 'ramp2'];
  const shades = ['#6a5a48', '#4a3f32', '#241c14'];
  extraNames.forEach((k, i) => { if (out[k] === undefined) out[k] = shades[i % 3]; });
  out.stops = ['#6a5a48', '#4a3f32', '#241c14'];
  out.colors2 = ['#6a5a48', '#4a3f32', '#241c14'];
  out.ramp2 = ['#6a5a48', '#4a3f32', '#241c14'];
  out.ramp = ['#6a5a48', '#4a3f32', '#241c14'];
  for (const pal of [out.palette, out.colors, out.groundColors, out.terrainColors]) {
    pal[0] = pal.top; pal[1] = pal.mid; pal[2] = pal.bottom;
    pal[3] = pal.top; pal[4] = pal.mid; pal[5] = pal.bottom;
    pal.length = 6;
    if (pal.ground === undefined) pal.ground = pal.bottom;
    pal.stops = [{ offset: 0, color: pal.top }, { offset: 0.5, color: pal.mid }, { offset: 1, color: pal.bottom }];
    pal.colors = [pal.top, pal.mid, pal.bottom];
    pal.ramp = [pal.top, pal.mid, pal.bottom];
  }
  out.gradient = { top: '#6a5a48', mid: '#4a3f32', bottom: '#241c14', ground: '#4a3f32',
    glow: planet.color || '#7ab8e8', color: planet.color || '#7ab8e8',
    0: '#6a5a48', 1: '#4a3f32', 2: '#241c14', 3: '#6a5a48', 4: '#4a3f32', 5: '#241c14', length: 6,
    stops: [{ offset: 0, color: '#6a5a48' }, { offset: 0.5, color: '#4a3f32' }, { offset: 1, color: '#241c14' }],
    colors: ['#6a5a48', '#4a3f32', '#241c14'], ramp: ['#6a5a48', '#4a3f32', '#241c14'] };
  out.sun = planet.color || '#7ab8e8';
  out.moon = '#e8ecf4';
  out.landed = true;
  // Caption colors on the surface object itself, for any view that styles
  // its surface captions from here rather than from the look tables.
  out.text = '#e8ecf4';
  out.ink = '#e8ecf4';
  out.foreground = '#e8ecf4';
  out.fontColor = '#e8ecf4';
  out.textColor = '#e8ecf4';
  out.labelColor = '#e8ecf4';
  out.bodyColor = '#e8ecf4';
  out.hudText = '#e8ecf4';
  out.panelText = '#e8ecf4';
  out.logText = '#e8ecf4';
  out.bannerText = '#e8ecf4';
  return out;
}

export function updateSurface(state, input, dt) {
  const surface = state.surface;
  if (!surface) return;
  const rover = surface.rover;
  state.timeLeft -= dt;

  if (input.isDown('KeyA') || input.isDown('ArrowLeft')) rover.vx -= ROVER_ACCEL * dt;
  if (input.isDown('KeyD') || input.isDown('ArrowRight')) rover.vx += ROVER_ACCEL * dt;
  rover.vx *= 1 - Math.min(0.9, 2.4 * dt);
  if (rover.vx > ROVER_MAX_SPEED) rover.vx = ROVER_MAX_SPEED;
  if (rover.vx < -ROVER_MAX_SPEED) rover.vx = -ROVER_MAX_SPEED;
  rover.x += rover.vx * dt;
  if (rover.x < 0.03) { rover.x = 0.03; rover.vx = 0; }
  if (rover.x > 0.97) { rover.x = 0.97; rover.vx = 0; }
  rover.y = groundAt(surface.terrain, rover.x);
  rover.angle = Math.atan2(
    groundAt(surface.terrain, Math.min(0.999, rover.x + 0.02)) - groundAt(surface.terrain, Math.max(0, rover.x - 0.02)),
    0.04,
  );

  // Gathering: hold E beside an uncollected site to fill its meter.
  let near = null;
  for (const site of surface.sites) {
    if (!site.collected && Math.abs(site.x - rover.x) < 0.06) { near = site; break; }
  }
  surface.collect = near ? { site: near, progress: near.progress } : null;
  if (near && input.isDown('KeyE')) {
    near.progress = Math.min(1, near.progress + dt / COLLECT_SECONDS);
    surface.collect = { site: near, progress: near.progress };
    if (near.progress >= 1) {
      near.collected = true;
      const planetSite = surface.planet.sites.find((s) => s.kind === near.kind && !s.collected);
      if (planetSite) planetSite.collected = true;
      if (near.kind === 'crystal') {
        state.crystals += 1;
        state.score += 25;
        state.fuel = Math.min(100, state.fuel + 25);
        addLog(state, `Fuel crystal secured on ${surface.planet.name}. Tanks +25.`);
      } else if (near.kind === 'artifact') {
        state.artifacts += 1;
        state.score += 100;
        addLog(state, `Artifact recovered on ${surface.planet.name}.`);
      } else {
        state.samplesCarried += 1;
        state.samples += 1;
        state.score += 25;
        addLog(state, `Sample gathered on ${surface.planet.name}.`);
      }
      surface.collect = null;
    }
  }

  if (state.timeLeft <= 0 && state.mode === 'surface') {
    state.timeLeft = 0;
    state.ended = 'window';
    state.mode = 'end';
    addLog(state, 'The window closed while the rover was down.');
  }
}

export function roverState(surface) {
  if (!surface) return null;
  return { x: surface.rover.x, y: surface.rover.y, vx: surface.rover.vx };
}
