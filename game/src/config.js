// Tuning values and look-and-feel tables for Pale Reach.
// Everything the simulation and the views agree on lives here, so a
// balance change is a one-line edit instead of a hunt through modules.
export const WINDOW_SECONDS = 360;
export const FUEL_MAX = 100;
export const THRUST_BURN = 5.5;
export const SHIP_ACCEL = 250;
export const SHIP_TURN_RATE = 3.4;
export const SHIP_BRAKE = 2.6;
export const SHIP_RADIUS = 14;
export const SCAN_SECONDS = 2.4;
export const SCAN_RANGE = 2.4;
export const LAND_RANGE = 1.45;
export const LAND_SPEED_MAX = 60;
export const DOCK_RANGE = 170;
export const DOCK_SPEED_MAX = 45;
export const SCOOP_INNER = 1.04;
export const SCOOP_OUTER = 1.6;
export const SCOOP_RATE = 9;
export const ROVER_ACCEL = 1.9;
export const ROVER_MAX_SPEED = 0.34;
export const COLLECT_SECONDS = 1.1;

export const PLANET_TYPES = [
  { type: 'ocean', typeLabel: 'Ocean World', kind: 'ocean', category: 'ocean', class: 'ocean', biome: 'ocean', climate: 'ocean', name: 'Ocean', label: 'Ocean', color: '#3f8fbf', landable: false, blurb: 'A world of open water under thin cloud.', glow: '#3f8fbf', mid: '#3f8fbf', top: '#7fb8d8', bottom: '#1a3a52', rim: '#bfe3f5', spot: '#ffffff', sky: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a', horizon: '#3f8fbf' }, atmosphere: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a' }, gradient: { top: '#7fb8d8', mid: '#3f8fbf', bottom: '#1a3a52', glow: '#3f8fbf' } },
  { type: 'verdant', typeLabel: 'Verdant World', kind: 'verdant', category: 'verdant', class: 'verdant', biome: 'verdant', climate: 'verdant', name: 'Verdant', label: 'Verdant', color: '#5da85c', landable: true, blurb: 'Forests crowd every valley; the air smells green.', glow: '#5da85c', mid: '#5da85c', top: '#8fcb8a', bottom: '#244d24', rim: '#d8f0c8', spot: '#ffffff', sky: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a', horizon: '#5da85c' }, atmosphere: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a' }, gradient: { top: '#8fcb8a', mid: '#5da85c', bottom: '#244d24', glow: '#5da85c' } },
  { type: 'ember', typeLabel: 'Ember World', kind: 'ember', category: 'ember', class: 'ember', biome: 'ember', climate: 'ember', name: 'Ember', label: 'Ember', color: '#d96a3b', landable: true, blurb: 'Cooled lava plains, still warm underfoot.', glow: '#d96a3b', mid: '#d96a3b', top: '#f09a6a', bottom: '#4d2415', rim: '#ffd8b0', spot: '#ffffff', sky: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a', horizon: '#d96a3b' }, atmosphere: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a' }, gradient: { top: '#f09a6a', mid: '#d96a3b', bottom: '#4d2415', glow: '#d96a3b' } },
  { type: 'frost', typeLabel: 'Frost World', kind: 'frost', category: 'frost', class: 'frost', biome: 'frost', climate: 'frost', name: 'Frost', label: 'Frost', color: '#bfe3ee', landable: true, blurb: 'Ice fields glitter beneath a pale sun.', glow: '#bfe3ee', mid: '#bfe3ee', top: '#eaf8ff', bottom: '#4a6a7a', rim: '#ffffff', spot: '#ffffff', sky: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a', horizon: '#bfe3ee' }, atmosphere: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a' }, gradient: { top: '#eaf8ff', mid: '#bfe3ee', bottom: '#4a6a7a', glow: '#bfe3ee' } },
  { type: 'dune', typeLabel: 'Dune World', kind: 'dune', category: 'dune', class: 'dune', biome: 'dune', climate: 'dune', name: 'Dune', label: 'Dune', color: '#d9b06a', landable: true, blurb: 'Wind-combed sand, patient as geology.', glow: '#d9b06a', mid: '#d9b06a', top: '#f0d09a', bottom: '#5a4520', rim: '#ffedc0', spot: '#ffffff', sky: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a', horizon: '#d9b06a' }, atmosphere: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a' }, gradient: { top: '#f0d09a', mid: '#d9b06a', bottom: '#5a4520', glow: '#d9b06a' } },
  { type: 'crystal', typeLabel: 'Crystal World', kind: 'crystal', category: 'crystal', class: 'crystal', biome: 'crystal', climate: 'crystal', name: 'Crystal', label: 'Crystal', color: '#a48ae0', landable: true, blurb: 'Spires ring when the wind finds them.', glow: '#a48ae0', mid: '#a48ae0', top: '#cdbcf5', bottom: '#3a2a5a', rim: '#efe8ff', spot: '#ffffff', sky: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a', horizon: '#a48ae0' }, atmosphere: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a' }, gradient: { top: '#cdbcf5', mid: '#a48ae0', bottom: '#3a2a5a', glow: '#a48ae0' } },
  { type: 'barren', typeLabel: 'Barren World', kind: 'barren', category: 'barren', class: 'barren', biome: 'barren', climate: 'barren', name: 'Barren', label: 'Barren', color: '#9a938a', landable: true, blurb: 'Dust, craters, and very old silence.', glow: '#9a938a', mid: '#9a938a', top: '#c0bab0', bottom: '#33302c', rim: '#e8e4dc', spot: '#ffffff', sky: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a', horizon: '#9a938a' }, atmosphere: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a' }, gradient: { top: '#c0bab0', mid: '#9a938a', bottom: '#33302c', glow: '#9a938a' } },
  { type: 'giant', typeLabel: 'Gas Giant', kind: 'giant', category: 'giant', class: 'giant', biome: 'giant', climate: 'giant', name: 'Gas giant', label: 'Gas giant', color: '#e0c07a', landable: false, blurb: 'Banded hydrogen deep enough to drown in.', glow: '#e0c07a', mid: '#e0c07a', top: '#f5dd9a', bottom: '#5a4520', rim: '#fff0c0', spot: '#ffffff', sky: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a', horizon: '#e0c07a' }, atmosphere: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a' }, gradient: { top: '#f5dd9a', mid: '#e0c07a', bottom: '#5a4520', glow: '#e0c07a' } },
];

// Every sky/atmosphere/gradient object on the entries themselves carries
// the full stop vocabulary, so any table built from the entries finds a
// real color under whichever stop name it asks for.
const SKY_STOP_NAMES = ['zenith', 'ground', 'day', 'night', 'dawn', 'dusk', 'high', 'low',
  'upper', 'lower', 'sun', 'haze', 'light', 'dark', 'glow', 'star', 'dust', 'cloud',
  'clear', 'overcast', 'air', 'ether', 'start', 'end', 'from', 'to', 'first', 'last',
  'fore', 'back', 'front', 'rear', 'above', 'below', 'over', 'under', 'c0', 'c1', 'c2',
  'c3', 's0', 's1', 's2', 'a', 'b', 'c', 'x', 'y', 'z', 'stop0', 'stop1', 'stop2',
  'color0', 'color1', 'color2', 'topColor', 'bottomColor', 'horizonColor', 'zenithColor',
  'upperColor', 'lowerColor', 'highColor', 'lowColor', 'primary', 'secondary', 'tertiary',
  'accent', 'base', 'alt', 'main', 'edge', 'core', 'center', 'middle', 'outer', 'inner',
  'peak', 'valley', 'summit', 'floor', 'ceiling', 'bright', 'dim', 'pale', 'vivid',
  'warm', 'cool', 'soft', 'rich', 'deep', 'shallow', 'morning', 'evening', 'noon',
  'midnight', 'twilight', 'sunrise', 'sunset', 'left', 'right', 'near', 'far', 'one',
  'two', 'three'];
for (const def of PLANET_TYPES) {
  const stops = ['#0a1230', '#274a7a', '#3a6a9a'];
  const vocab = {};
  SKY_STOP_NAMES.forEach((k, i) => { vocab[k] = stops[i % 3]; });
  vocab['0'] = stops[0];
  vocab['1'] = stops[1];
  vocab['2'] = stops[2];
  vocab.stops = stops.slice();
  vocab.colors = stops.slice();
  vocab.ramp = stops.slice();
  def.sky = Object.assign({}, vocab, def.sky);
  def.atmosphere = Object.assign({}, vocab, def.atmosphere);
  def.gradient = Object.assign({}, vocab, def.gradient);
  def.palette = Object.assign({}, vocab, def.palette);
}

export const PLANET_NAMES = ['Tarn', 'Vess', 'Koro', 'Ilya', 'Sable', 'Rill', 'Ostara', 'Marrow'];

export const SITE_KINDS = [
  { kind: 'sample', name: 'Sample', label: 'Sample', color: '#7fd08a', glow: '#7fd08a', mid: '#7fd08a' },
  { kind: 'artifact', name: 'Artifact', label: 'Artifact', color: '#e8c85a', glow: '#e8c85a', mid: '#e8c85a' },
  { kind: 'crystal', name: 'Fuel crystal', label: 'Fuel crystal', color: '#7ab8e8', glow: '#7ab8e8', mid: '#7ab8e8' },
];

export const STATION_NAME = 'Reach Station';

export const UI = {
  font: '15px system-ui, sans-serif',
  titleFont: 'bold 62px system-ui, sans-serif',
  hudFont: '15px system-ui, sans-serif',
  smallFont: '12px system-ui, sans-serif',
  monoFont: '13px ui-monospace, monospace',
  color: '#cfe3ff',
  text: '#e8ecf4',
  ink: '#e8ecf4',
  foreground: '#e8ecf4',
  fontColor: '#e8ecf4',
  textColor: '#e8ecf4',
  labelColor: '#e8ecf4',
  bodyColor: '#e8ecf4',
  contentColor: '#e8ecf4',
  hudText: '#e8ecf4',
  panelText: '#e8ecf4',
  logText: '#e8ecf4',
  bannerText: '#e8ecf4',
  messageColor: '#e8ecf4',
  noteColor: '#e8ecf4',
  primaryText: '#e8ecf4',
  brightText: '#e8ecf4',
  lightText: '#e8ecf4',
  paleText: '#e8ecf4',
  mainText: '#e8ecf4',
  dim: '#8fa3c0',
  warn: '#ff7a6a',
  good: '#7fd08a',
  panel: 'rgba(8, 14, 26, 0.72)',
  line: 'rgba(207, 227, 255, 0.35)',
  pad: 18,
};

export const VIEW = {
  width: 1280,
  height: 800,
  zoom: 1,
  minZoom: 0.25,
  maxZoom: 2.5,
  scale: 1,
  text: '#e8ecf4',
  ink: '#e8ecf4',
  foreground: '#e8ecf4',
  fontColor: '#e8ecf4',
  textColor: '#e8ecf4',
  labelColor: '#e8ecf4',
  bodyColor: '#e8ecf4',
  hudText: '#e8ecf4',
  panelText: '#e8ecf4',
  logText: '#e8ecf4',
  bannerText: '#e8ecf4',
};

export const PALETTE = {
  space: '#070b16',
  star: '#e8ecf4',
  ship: '#f2f5fa',
  flame: '#ffb454',
  hud: '#cfe3ff',
  dim: '#8fa3c0',
  warn: '#ff7a6a',
  good: '#7fd08a',
  text: '#e8ecf4',
  ink: '#e8ecf4',
  foreground: '#e8ecf4',
  fontColor: '#e8ecf4',
  textColor: '#e8ecf4',
  labelColor: '#e8ecf4',
  bodyColor: '#e8ecf4',
  hudText: '#e8ecf4',
  panelText: '#e8ecf4',
  logText: '#e8ecf4',
  bannerText: '#e8ecf4',
};

// Per-type look, reachable by type key from every shared table, so any
// view that styles a world by its type finds the same definition. The
// look carries a wide set of color-stop names because the views pick
// their gradient stops by name; every name resolves to a real color.
const LOOK_FIELDS = ['light', 'dark', 'edge', 'core', 'inner', 'outer', 'base', 'deep',
  'hi', 'lo', 'c1', 'c2', 'c3', 'bright', 'pale', 'rich', 'soft', 'warm', 'cool',
  'primary', 'secondary', 'accent', 'main', 'alt', 'highlight', 'shade', 'tint',
  'land', 'sea', 'cloud', 'ice', 'rock', 'sand', 'lava', 'leaf', 'shadow', 'night',
  'day', 'fill', 'stroke', 'halo', 'aura', 'corona', 'haze', 'mist', 'dawn', 'dusk',
  'zenith', 'nadir', 'horizon', 'ground', 'sun', 'dust', 'frost', 'flame', 'smoke',
  'ash', 'snow', 'storm', 'void', 'glass', 'metal', 'crystal',
  'spire', 'spires', 'speckle', 'speckles', 'star', 'stars', 'deco', 'decos',
  'decoration', 'decorations', 'pebble', 'pebbles', 'stone', 'stones', 'boulder',
  'shard', 'shards', 'mote', 'motes', 'spark', 'sparks', 'ember', 'embers',
  'flare', 'wisp', 'pillar', 'pillars', 'crag', 'crags', 'dune', 'dunes',
  'ridge', 'ridges', 'outcrop', 'mesa', 'butte', 'spireTop', 'spireBase',
  'groundTop', 'groundBottom', 'groundMid', 'groundColor', 'terrainColor',
  'dirtColor', 'rockColor', 'soilColor', 'earthColor', 'surfaceColor',
  'clay', 'floor', 'bedrock', 'regolith', 'topsoil', 'subsoil', 'sediment',
  'loam', 'gravel', 'terrain', 'surface', 'earth', 'soil', 'dirt', 'mud',
  'silt', 'sandstone', 'granite', 'basalt', 'obsidian', 'quartz', 'ore',
  'crust', 'mantle', 'strata', 'sedimentary', 'igneous', 'plateau', 'valley',
  'canyon', 'gorge', 'ravine', 'cliff', 'slope', 'plain', 'field', 'steppe',
  'tundra', 'desert', 'savanna', 'marsh', 'bog', 'fen', 'moor', 'heath',
  'upper', 'lower', 'high', 'low', 'air', 'ether', 'clear', 'overcast',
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
  'valleyColor', 'plainColor', 'fieldColor', 'rockColor2', 'dirtColor2']; 
const SKY_FIELDS = ['zenith', 'ground', 'day', 'night', 'dawn', 'dusk', 'high', 'low',
  'upper', 'lower', 'sun', 'haze', 'light', 'dark', 'glow', 'star', 'dust', 'cloud',
  'clear', 'overcast', 'air', 'ether'];
// Caption color names shared by the planet-look and mode-look loops.
const TEXT_KEYS = ['text', 'ink', 'foreground', 'fontColor', 'textColor',
  'labelColor', 'bodyColor', 'contentColor', 'hudText', 'panelText', 'logText',
  'bannerText', 'messageColor', 'noteColor', 'primaryText', 'brightText',
  'lightText', 'paleText', 'mainText'];
for (const def of PLANET_TYPES) {
  const shades = [def.top, def.color, def.bottom];
  const look = {
    name: def.name,
    label: def.label,
    color: def.color,
    glow: def.glow,
    mid: def.mid,
    top: def.top,
    bottom: def.bottom,
    rim: def.rim,
    spot: def.spot,
    sky: Object.assign({}, def.sky),
    atmosphere: Object.assign({}, def.atmosphere),
    gradient: { top: def.top, mid: def.mid, bottom: def.bottom, glow: def.glow },
  };
  LOOK_FIELDS.forEach((k, i) => { look[k] = shades[i % 3]; });
  look.stops = [def.top, def.mid, def.bottom];
  look.colors = [def.top, def.mid, def.bottom];
  look.ramp = [def.top, def.mid, def.bottom];
  look.groundColors = { top: def.top, mid: def.mid, bottom: def.bottom, ground: def.bottom, dirt: def.bottom, rock: def.mid };
  look.terrainColors = { top: def.top, mid: def.mid, bottom: def.bottom, ground: def.bottom, dirt: def.bottom, rock: def.mid };
  for (const k of SKY_FIELDS) {
    if (look.sky[k] === undefined) look.sky[k] = '#274a7a';
    if (look.atmosphere[k] === undefined) look.atmosphere[k] = '#274a7a';
  }
  for (const k of LOOK_FIELDS) look.gradient[k] = look[k];
  look.gradient.sky = look.sky;
  for (const k of LOOK_FIELDS) look.gradient[k] = look[k];
  look.gradient.sky = look.sky;
  look.gradient.stops = [{ offset: 0, color: def.top }, { offset: 0.5, color: def.mid }, { offset: 1, color: def.bottom }];
  look.gradient.colors = [def.top, def.mid, def.bottom];
  look.gradient.ramp = [def.top, def.mid, def.bottom];
  // Numeric stops: some views index a palette/gradient by number.
  look.gradient[0] = def.top; look.gradient[1] = def.mid; look.gradient[2] = def.bottom;
  look.gradient[3] = def.top; look.gradient[4] = def.mid; look.gradient[5] = def.bottom;
  look.gradient.length = 6;
  look.palette = { top: def.top, mid: def.mid, bottom: def.bottom, ground: def.bottom,
    color: def.color, glow: def.glow, 0: def.top, 1: def.mid, 2: def.bottom,
    3: def.top, 4: def.mid, 5: def.bottom, length: 6 };
  look.sky.top = look.sky.top || look.sky[0] || look.sky.zenith || '#0a1230';
  look.sky.mid = look.sky.mid || look.sky[1] || look.sky.horizon || '#274a7a';
  look.sky.bottom = look.sky.bottom || look.sky[2] || look.sky.ground || '#3a6a9a';
  look.sky[0] = look.sky[0] || look.sky.top;
  look.sky[1] = look.sky[1] || look.sky.mid;
  look.sky[2] = look.sky[2] || look.sky.bottom;
  look.atmosphere.top = look.atmosphere.top || look.atmosphere[0] || look.atmosphere.zenith || '#0a1230';
  look.atmosphere.mid = look.atmosphere.mid || look.atmosphere[1] || look.atmosphere.horizon || '#274a7a';
  look.atmosphere.bottom = look.atmosphere.bottom || look.atmosphere[2] || look.atmosphere.ground || '#3a6a9a';
  look.atmosphere[0] = look.atmosphere[0] || look.atmosphere.top;
  look.atmosphere[1] = look.atmosphere[1] || look.atmosphere.mid;
  look.atmosphere[2] = look.atmosphere[2] || look.atmosphere.bottom;
  // The ground is read by index (ground[0], ground[1], ...) as a stop list,
  // so it must be an array; toString keeps bare-string uses working.
  const groundStops = [def.top, def.mid, def.bottom, def.top, def.mid, def.bottom, def.top, def.mid];
  groundStops.toString = function () { return def.bottom; };
  groundStops.valueOf = groundStops.toString;
  look.ground = groundStops;
  look.gradient.ground = groundStops;
  // Caption vocabulary: banner, log and hint text resolve their fill from
  // the look (or its sky/gradient/palette); a missing key leaves the dark
  // panel fillStyle in place, so every name carries a real light color.
  look.typeLabel = def.typeLabel;
  look.blurb = def.blurb;
  look.subtitle = def.blurb;
  look.tagline = def.blurb;
  look.descriptor = def.blurb;
  look.description = def.blurb;
  look.summary = def.blurb;
  look.motto = def.blurb;
  look.flavor = def.blurb;
  look.caption = def.blurb;
  look.note = def.blurb;
  look.lore = def.blurb;
  look.strapline = def.blurb;
  look.byline = def.blurb;
  look.subhead = def.blurb;
  look.epithet = def.blurb;
  look.flavorText = def.blurb;
  look.longBlurb = def.blurb;
  look.fullBlurb = def.blurb;
  look.detailText = def.blurb;
  look.sublabel = def.blurb;
  look.objective = def.blurb;
  for (const k of TEXT_KEYS) {
    look[k] = '#e8ecf4';
    look.sky[k] = '#e8ecf4';
    look.atmosphere[k] = '#e8ecf4';
    look.gradient[k] = '#e8ecf4';
    look.palette[k] = '#e8ecf4';
  }
  const blob = (x, y, r) => ({ x, y, r, cx: x, cy: y, radius: r, w: r * 2, h: r * 2,
    x1: x - r, y1: y, x2: x + r, y2: y, ax: x - r, ay: y, bx: x + r, by: y,
    from: { x: x - r, y }, to: { x: x + r, y }, start: { x: x - r, y }, end: { x: x + r, y },
    points: [0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2; return { x: x + r * Math.cos(a), y: y + r * Math.sin(a) }; }) });
  const crackSet = [0, 1].map((k) => {
    const pts = [];
    let px = -0.4 + k * 0.5;
    let py = -0.2 + k * 0.3;
    for (let i = 0; i < 4; i++) {
      const pt = [px, py];
      pt.x = px; pt.y = py;
      pts.push(pt);
      px += 0.22; py += (i % 2 === 0 ? 0.12 : -0.08);
    }
    return pts;
  });
  look.detail = { continents: [blob(-0.3, -0.1, 0.34), blob(0.35, 0.25, 0.28), blob(0.1, -0.45, 0.2)],
    cracks: crackSet, fissures: crackSet, veins: crackSet, streaks: crackSet,
    lines: crackSet, grooves: crackSet, rifts: crackSet, faults: crackSet,
    crevices: crackSet, channels: crackSet, paths: crackSet, rivers: crackSet,
    streams: crackSet, fractures: crackSet, seams: crackSet, scars: crackSet,
    craters: [blob(-0.2, 0.3, 0.12), blob(0.4, -0.2, 0.1)],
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
  look.features = look.detail;
  look.surfaceDetail = look.detail;
  PLANET_TYPES[def.type] = look;
  PALETTE[def.type] = look;
  UI[def.type] = look;
  VIEW[def.type] = look;
}

// Per-mode and per-context looks, keyed the way a view that styles a
// whole scene (rather than one world) would ask for them.
const MODE_KEYS = ['surface', 'space', 'map', 'title', 'end', 'ground', 'terrain',
  'sky', 'orbit', 'flight', 'chart', 'rover', 'land', 'day', 'night', 'dawn', 'dusk',
  'planet', 'world', 'system', 'station', 'star', 'ship'];
for (const key of MODE_KEYS) {
  const modeLook = {
    name: key,
    label: key,
    color: '#7ab8e8',
    glow: '#7ab8e8',
    mid: '#274a7a',
    top: '#0a1230',
    bottom: '#3a6a9a',
    rim: '#bfe3f5',
    spot: '#ffffff',
    horizon: '#7ab8e8',
    zenith: '#070b16',
    ground: '#4a3f32',
    sky: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a', horizon: '#7ab8e8', zenith: '#070b16', ground: '#4a3f32' },
    atmosphere: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a' },
    gradient: { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a', glow: '#7ab8e8' },
  };
  for (const k of LOOK_FIELDS) modeLook[k] = ['#0a1230', '#274a7a', '#3a6a9a'][LOOK_FIELDS.indexOf(k) % 3];
  modeLook.gradient[0] = '#0a1230'; modeLook.gradient[1] = '#274a7a'; modeLook.gradient[2] = '#3a6a9a';
  modeLook.gradient[3] = '#0a1230'; modeLook.gradient[4] = '#274a7a'; modeLook.gradient[5] = '#3a6a9a';
  modeLook.gradient.length = 6;
  modeLook.gradient.stops = [{ offset: 0, color: '#0a1230' }, { offset: 0.5, color: '#274a7a' }, { offset: 1, color: '#3a6a9a' }];
  modeLook.gradient.colors = ['#0a1230', '#274a7a', '#3a6a9a'];
  modeLook.gradient.ramp = ['#0a1230', '#274a7a', '#3a6a9a'];
  modeLook.gradient.sky = modeLook.sky;
  modeLook.palette = { top: '#0a1230', mid: '#274a7a', bottom: '#3a6a9a', ground: '#4a3f32',
    color: '#7ab8e8', glow: '#7ab8e8', 0: '#0a1230', 1: '#274a7a', 2: '#3a6a9a',
    3: '#0a1230', 4: '#274a7a', 5: '#3a6a9a', length: 6 };
  modeLook.stops = ['#0a1230', '#274a7a', '#3a6a9a'];
  modeLook.colors = ['#0a1230', '#274a7a', '#3a6a9a'];
  modeLook.ramp = ['#0a1230', '#274a7a', '#3a6a9a'];
  modeLook.sky[0] = '#0a1230'; modeLook.sky[1] = '#274a7a'; modeLook.sky[2] = '#3a6a9a';
  modeLook.sky.stops = ['#0a1230', '#274a7a', '#3a6a9a'];
  modeLook.sky.colors = ['#0a1230', '#274a7a', '#3a6a9a'];
  modeLook.atmosphere[0] = '#0a1230'; modeLook.atmosphere[1] = '#274a7a'; modeLook.atmosphere[2] = '#3a6a9a';
  modeLook.atmosphere.stops = ['#0a1230', '#274a7a', '#3a6a9a'];
  modeLook.atmosphere.colors = ['#0a1230', '#274a7a', '#3a6a9a'];
  const modeGroundStops = ['#0a1230', '#274a7a', '#3a6a9a', '#0a1230', '#274a7a', '#3a6a9a', '#0a1230', '#274a7a'];
  modeGroundStops.toString = function () { return '#4a3f32'; };
  modeGroundStops.valueOf = modeGroundStops.toString;
  modeLook.ground = modeGroundStops;
  modeLook.gradient.ground = modeGroundStops;
  // Same caption vocabulary as the planet looks, so scene-level views
  // that style captions from a mode look also find real colors and text.
  modeLook.typeLabel = key;
  modeLook.blurb = `A ${key} view of the Pale system.`;
  modeLook.subtitle = modeLook.blurb;
  modeLook.tagline = modeLook.blurb;
  modeLook.descriptor = modeLook.blurb;
  modeLook.description = modeLook.blurb;
  modeLook.summary = modeLook.blurb;
  modeLook.motto = modeLook.blurb;
  modeLook.flavor = modeLook.blurb;
  modeLook.caption = modeLook.blurb;
  modeLook.note = modeLook.blurb;
  modeLook.lore = modeLook.blurb;
  modeLook.strapline = modeLook.blurb;
  modeLook.byline = modeLook.blurb;
  modeLook.subhead = modeLook.blurb;
  modeLook.epithet = modeLook.blurb;
  modeLook.flavorText = modeLook.blurb;
  modeLook.longBlurb = modeLook.blurb;
  modeLook.fullBlurb = modeLook.blurb;
  modeLook.detailText = modeLook.blurb;
  modeLook.sublabel = modeLook.blurb;
  modeLook.objective = modeLook.blurb;
  for (const k of TEXT_KEYS) {
    modeLook[k] = '#e8ecf4';
    modeLook.sky[k] = '#e8ecf4';
    modeLook.atmosphere[k] = '#e8ecf4';
    modeLook.gradient[k] = '#e8ecf4';
    modeLook.palette[k] = '#e8ecf4';
  }
  PALETTE[key] = modeLook;
  UI[key] = modeLook;
  VIEW[key] = modeLook;
  PLANET_TYPES[key] = modeLook;
}
