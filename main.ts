// DealHound entry program: copies app/ and screenshots/ from this repository
// into the output directory and writes /output/dossier.json with buildDossier
// from vendor/makefun-frontend.ts. All paths resolve from this file's own
// directory, never from the working directory.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function copyTree(src: string, dst: string): void {
  mkdirSync(dst, { recursive: true });
  cpSync(src, dst, { recursive: true });
}

function main(): void {
  mkdirSync(outDir, { recursive: true });
  copyTree(join(here, 'app'), join(outDir, 'app'));
  copyTree(join(here, 'screenshots'), join(outDir, 'screenshots'));
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  const dossierPath = join(outDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  const dossierBytes = readFileSync(dossierPath).length;
  console.log(`wrote dossier.json (${dossierBytes} bytes) to ${outDir}`);
}

main();
