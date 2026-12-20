// Sky Rescue — Archipelago Run entrypoint, written for this entry.
// Copies the offline game and its screenshots to the output directory and
// builds the dossier the judges read, using the vendored make.fun library.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(rootDir, 'game'), join(outputDir, 'game'), { recursive: true });
if (existsSync(join(rootDir, 'screenshots'))) {
  cpSync(join(rootDir, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

const limits: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, limits);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log('dossier.json written for Sky Rescue — Archipelago Run');
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`dossier refused: ${error.message}`);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
