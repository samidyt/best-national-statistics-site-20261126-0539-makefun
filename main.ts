// NusaData — the entrypoint for "Make the best national statistics site".
//
// A Node 22 program, standard library only. It hands the site in: it copies
// app/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json with buildDossier from vendor/makefun-frontend.ts
// (the kit's copy, unchanged — the scorer rebuilds the dossier with its own
// copy and compares the two byte for byte, so this file must not touch the
// dossier's bytes itself).
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The run is deterministic: it writes the same bytes every time. It copies
// only the site's own files, in directory order, and writes no timestamps,
// random values or environment-dependent content anywhere in /output.
//
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function handIn() {
  // Fail loudly, before writing anything, if the site is not where this
  // file expects it: a silent partial hand-in would be worse than an error.
  if (!existsSync(join(repoRoot, 'app', 'index.html'))) {
    throw new Error('app/index.html is missing beside main.ts; nothing was written');
  }
  // Start from a clean slate so a second run writes exactly what the first
  // wrote, even if /output already holds an earlier run's files.
  for (const name of ['app', 'screenshots', 'dossier.json']) {
    const target = join(outputDir, name);
    if (existsSync(target)) rmSync(target, { recursive: true, force: true });
  }
  mkdirSync(outputDir, { recursive: true });

  // The site: static files, no build step, nothing loaded over the network.
  cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });

  // The screenshots: real renders of the site's own code, taken in a browser.
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  if (existsSync(join(repoRoot, 'screenshots'))) {
    cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
  }

  // The dossier the judge reads: screenshots plus a text of the site.
  // The caps are the scorer's own (see the kit's RULES.txt): at most 4
  // screenshots of 256 KiB each, at most 993 files and 16 MiB in app/,
  // and the dossier text capped at 160 KiB.
  const dossier = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log('wrote ' + outputDir + '/dossier.json (' + dossier.length + ' bytes)');
}

handIn();
