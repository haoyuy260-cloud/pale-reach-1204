import { chmodSync, cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// The scorer runs `node /bot/main.ts` from working directory / with the
// repository mounted read-only at MAKEFUN_BOT_DIR, so every repository path
// must be absolute: a relative read resolves against / and does not exist.
const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? 'out';
mkdirSync(out, { recursive: true });
cpSync(join(botDir, 'game'), `${out}/game`, { recursive: true });
cpSync(join(botDir, 'screenshots'), `${out}/screenshots`, { recursive: true });

// Files left in /output must be world-readable (0644) and directories 0755;
// copies from the read-only mount arrive 0444/0555.
const fixModes = (dir: string): void => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { fixModes(p); chmodSync(p, 0o755); } else chmodSync(p, 0o644);
  }
};
fixModes(`${out}/game`);
fixModes(`${out}/screenshots`);
chmodSync(`${out}/game`, 0o755);
chmodSync(`${out}/screenshots`, 0o755);
const caps = {
  text_max_bytes: 1048576,
  screenshots: { max: 8, max_bytes: 262144 },
};
writeFileSync(`${out}/dossier.json`, buildDossier(out, caps));
chmodSync(`${out}/dossier.json`, 0o644);
