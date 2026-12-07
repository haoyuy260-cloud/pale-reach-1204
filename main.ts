import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { buildDossier } from './vendor/makefun-game.ts';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? 'out';
mkdirSync(out, { recursive: true });
cpSync('game', `${out}/game`, { recursive: true });
cpSync('screenshots', `${out}/screenshots`, { recursive: true });
const caps = {
  text_max_bytes: 1048576,
  screenshots: { max: 8, max_bytes: 262144 },
};
writeFileSync(`${out}/dossier.json`, buildDossier(out, caps));
