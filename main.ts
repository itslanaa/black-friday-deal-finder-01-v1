// TruePrice Friday — the entrypoint (Node 22, standard library only).
// The site is plain static files under app/ (index.html, styles.css,
// app.js and deals.js, hand-written, no framework, no network request).
// This program hands it in: it copies app/ and screenshots/ from beside
// this file into the output directory and writes /output/dossier.json,
// the summary the judge reads, with the vendored make.fun library.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

// Turn B note: the dossier is written here, and its byte count is logged.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// Caps from the scorer's gate: at most 4 screenshots, each at most 256 KiB;
// app/ at most 993 files and 16 MiB in all; dossier at most 1.5 MiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log(`TruePrice Friday: wrote ${outDir}/dossier.json (${dossier.length} bytes)`);
