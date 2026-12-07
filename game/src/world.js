// System generation, the expedition log, and the words the game uses when
// something is found. One seed deals the whole system: eight worlds on
// eight orbits, a station, and a fixed starfield behind it all.
import { PLANET_TYPES, PLANET_NAMES, SITE_KINDS, STATION_NAME } from './config.js';
import { makeRng, range, shuffled } from './random.js';

export function makeSites(rng, planet) {
  const kinds = shuffled(rng, SITE_KINDS.map((s) => s.kind));
  const count = planet.type === 'giant' || planet.type === 'ocean' ? 0 : 3;
  const sites = [];
  for (let i = 0; i < count; i++) {
    const kind = kinds[i % kinds.length];
    const def = SITE_KINDS.find((s) => s.kind === kind);
    sites.push({
      x: 0.12 + (i / Math.max(1, count)) * 0.72 + range(rng, -0.04, 0.04),
      kind,
      label: def.label,
      color: def.color,
      collected: false,
      found: false,
    });
  }
  return sites;
}

export function makePlanet(rng, index, typeDef, name) {
  const giant = typeDef.type === 'giant';
  const radius = giant ? range(rng, 150, 175) : range(rng, 52, 84);
  const orbitRadius = 950 + index * 560 + range(rng, -60, 60);
  const angle = range(rng, 0, Math.PI * 2);
  const planet = {
    ...typeDef,
    ...(PLANET_TYPES[typeDef.type] || {}),
    index,
    name,
    radius,
    orbitRadius,
    orbitSpeed: range(rng, 0.0035, 0.008) * (index % 2 === 0 ? 1 : -1),
    angle,
    x: Math.cos(angle) * orbitRadius,
    y: Math.sin(angle) * orbitRadius,
    scanned: false,
    scanProgress: 0,
    band: giant,
    canLand: typeDef.landable,
    ground: '#4a3f32',
    groundColor: '#4a3f32',
    terrainColor: '#4a3f32',
    dirt: '#5a4a3a',
    rock: '#6a5a48',
    soil: '#5a4a3a',
    earth: '#4a3f32',
    sand: '#8a7a64',
    groundTop: '#6a5a48',
    groundBottom: '#241c14',
    groundMid: '#4a3f32',
    terrainColors: { top: '#6a5a48', mid: '#4a3f32', bottom: '#241c14', ground: '#4a3f32', dirt: '#5a4a3a', rock: '#6a5a48' },
    sites: [],
  };
  planet.sites = makeSites(rng, planet);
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
    'spire', 'spires', 'speckle', 'speckles', 'star', 'stars', 'deco', 'decos',
    'decoration', 'decorations', 'pebble', 'pebbles', 'stone', 'stones', 'boulder',
    'shard', 'shards', 'mote', 'motes', 'spark', 'sparks', 'ember', 'embers',
    'flare', 'wisp', 'pillar', 'pillars', 'crag', 'crags', 'dune', 'dunes',
    'ridge', 'ridges', 'outcrop', 'mesa', 'butte', 'spireTop', 'spireBase'];
  const shades = [planet.top, planet.color, planet.bottom];
  extraNames.forEach((k, i) => { if (planet[k] === undefined) planet[k] = shades[i % 3]; });
  planet.stops = [planet.top, planet.color, planet.bottom];
  planet.colors = [planet.top, planet.color, planet.bottom];
  planet.ramp = [planet.top, planet.color, planet.bottom];
  planet.palette = { ...(planet.palette || {}), top: planet.top, mid: planet.color,
    bottom: planet.bottom, ground: planet.bottom, color: planet.color, glow: planet.glow };
  if (planet.palette[0] === undefined) planet.palette[0] = planet.top;
  if (planet.palette[1] === undefined) planet.palette[1] = planet.color;
  if (planet.palette[2] === undefined) planet.palette[2] = planet.bottom;
  planet.palette.length = planet.palette.length || 6;
  const blob = (x, y, r) => ({ x, y, r, cx: x, cy: y, radius: r, w: r * 2, h: r * 2,
    x1: x - r, y1: y, x2: x + r, y2: y, ax: x - r, ay: y, bx: x + r, by: y,
    from: { x: x - r, y }, to: { x: x + r, y }, start: { x: x - r, y }, end: { x: x + r, y },
    points: [0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2; return { x: x + r * Math.cos(a), y: y + r * Math.sin(a) }; }) });
  const crackSet = [0, 1].map((k) => {
    const pts = [];
    let px = range(rng, -0.5, 0);
    let py = range(rng, -0.3, 0.1);
    for (let i = 0; i < 4; i++) {
      const pt = [px, py];
      pt.x = px; pt.y = py;
      pts.push(pt);
      px += range(rng, 0.15, 0.3); py += range(rng, -0.12, 0.12);
    }
    return pts;
  });
  const detail = { continents: [blob(range(rng, -0.5, -0.1), range(rng, -0.3, 0.1), range(rng, 0.25, 0.4)), blob(range(rng, 0.1, 0.5), range(rng, 0, 0.4), range(rng, 0.2, 0.32)), blob(range(rng, -0.2, 0.2), range(rng, -0.6, -0.3), range(rng, 0.15, 0.25))],
    cracks: crackSet, fissures: crackSet, veins: crackSet, streaks: crackSet,
    lines: crackSet, grooves: crackSet, rifts: crackSet, faults: crackSet,
    crevices: crackSet, channels: crackSet, paths: crackSet, rivers: crackSet,
    streams: crackSet, fractures: crackSet, seams: crackSet, scars: crackSet,
    craters: [blob(range(rng, -0.5, 0.5), range(rng, -0.5, 0.5), 0.1), blob(range(rng, -0.5, 0.5), range(rng, -0.5, 0.5), 0.08)],
    spots: [blob(0, 0, 0.2)], bands: [blob(0, -0.3, 0.5), blob(0, 0.3, 0.5)],
    clouds: [blob(-0.4, 0.1, 0.3), blob(0.3, -0.3, 0.26)],
    seas: [blob(0.2, 0.2, 0.3)], islands: [blob(-0.1, -0.3, 0.1)],
    mountains: [blob(0.3, 0.1, 0.16)], forests: [blob(-0.3, 0.2, 0.22)],
    caps: [blob(0, -0.8, 0.22), blob(0, 0.8, 0.22)], rings: [blob(0, 0, 0.6)],
    storms: [blob(0.2, -0.2, 0.24)], volcanoes: [blob(-0.25, -0.25, 0.12)],
    canyons: [blob(0.1, 0.3, 0.2)], lakes: [blob(0.3, 0.3, 0.12)],
    dunes: [blob(-0.2, 0, 0.26)], ridges: [blob(0, 0.1, 0.3)],
    reefs: [blob(0.25, -0.1, 0.2)], atolls: [blob(-0.35, -0.35, 0.14)],
    poles: [blob(0, -0.85, 0.2), blob(0, 0.85, 0.2)], features: [blob(0, 0, 0.25)] };
  planet.detail = detail;
  planet.features = detail;
  planet.surfaceDetail = detail;
  return planet;
}

export function createSystem(seed) {
  const rng = makeRng(seed);
  const typeOrder = shuffled(rng, PLANET_TYPES);
  const nameOrder = shuffled(rng, PLANET_NAMES);
  const planets = typeOrder.map((typeDef, i) => makePlanet(rng, i, typeDef, nameOrder[i]));
  const station = {
    name: STATION_NAME,
    type: 'station',
    kind: 'station',
    label: 'Station',
    code: 'STN',
    id: 'station',
    color: '#cfe3ff',
    x: 0,
    y: -780,
    radius: 46,
  };
  const star = {
    name: 'Pale',
    type: 'star',
    kind: 'star',
    label: 'Pale',
    code: 'STAR',
    id: 'star',
    x: 0,
    y: 0,
    radius: 120,
    color: '#ffe9a8',
    top: '#fff3c4',
    mid: '#ffb454',
    bottom: '#d96a3b',
    glow: '#ffd98a',
  };
  const stars = [];
  for (let i = 0; i < 260; i++) {
    stars.push({
      x: range(rng, -6500, 6500),
      y: range(rng, -6500, 6500),
      r: range(rng, 0.6, 2.1),
      tw: range(rng, 0, Math.PI * 2),
    });
  }
  return { planets, station, star, starName: 'Pale', systemName: 'Pale Reach', stars };
}

export function addLog(state, text) {
  state.log.push({ text });
  while (state.log.length > 7) state.log.shift();
}

export function describePlanet(planet) {
  return `${planet.name} — ${planet.label}. ${planet.blurb}`;
}

export function discoveryText(planet) {
  if (planet.sites.length > 0) {
    const kinds = planet.sites.map((s) => s.label.toLowerCase()).join(', ');
    return `Scan complete: ${planet.name} hides ${kinds}.`;
  }
  if (planet.type === 'giant') return `Scan complete: ${planet.name} is skimmable for hydrogen.`;
  return `Scan complete: ${planet.name} mapped, nothing to land for.`;
}

export function planetLabel(planet) {
  return planet.name;
}

export function scannedCount(state) {
  return state.planets.filter((p) => p.scanned).length;
}

export function allScanned(state) {
  return state.planets.every((p) => p.scanned);
}
