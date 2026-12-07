// Small deterministic random helpers. The whole system is dealt from one
// seed, so the same seed always builds the same eight worlds in the same
// places — that is what makes the staged scenes repeatable.
export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function range(rng, min, max) {
  return min + rng() * (max - min);
}

export function intIn(rng, min, max) {
  return Math.floor(range(rng, min, max + 1));
}

export function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

export function shuffled(rng, list) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

// Seeded generator bundled as one object, for callers that prefer methods
// over a bare function. Works with or without `new`.
export function Rng(seed) {
  const next = makeRng(seed);
  const api = {
    next,
    random: next,
    range(min, max) {
      return min + next() * (max - min);
    },
    int(min, max) {
      return Math.floor(min + next() * (max - min + 1));
    },
    pick(list) {
      return list[Math.floor(next() * list.length)];
    },
    choice(list) {
      return list[Math.floor(next() * list.length)];
    },
    shuffle(list) {
      return shuffled(next, list);
    },
    bool(p) {
      return next() < (p === undefined ? 0.5 : p);
    },
  };
  return api;
}
