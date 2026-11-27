// Bargain Beacon — entry program (Node 22, standard library only).
// Copies app/ and screenshots/ from this repository into the output
// directory and writes /output/dossier.json with buildDossier from
// vendor/makefun-frontend.ts, exactly as the bounty requires.
//
// Run locally:  MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader: /output is the output directory.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

mkdirSync(outDir, { recursive: true });
// Only clear previous output inside outDir; never remove outDir itself:
// in the grader /output is a mount point and removing it fails (errno -4094).
for (const name of ["app", "screenshots", "dossier.json"]) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

for (const name of ["app", "screenshots"]) {
  const src = join(repoRoot, name);
  if (!existsSync(src)) throw new Error(`missing ${name}/ in ${repoRoot}`);
  cpSync(src, join(outDir, name), { recursive: true });
}

writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// Verify the output before declaring success: a silent copy of a broken
// tree used to pass as a good build. Every screenshot must exist and be
// non-empty, the app entry point must be present, and the dossier must
// parse back as JSON.
const shots = readdirSync(join(outDir, "screenshots")).filter((f) => f.endsWith(".jpg"));
if (shots.length !== 4) throw new Error(`expected 4 screenshots, found ${shots.length}`);
for (const f of shots) {
  if (statSync(join(outDir, "screenshots", f)).size === 0) throw new Error(`empty screenshot ${f}`);
}
if (!existsSync(join(outDir, "app", "index.html"))) throw new Error("missing app/index.html in output");
const dossier = JSON.parse(readFileSync(join(outDir, "dossier.json"), "utf8"));
if (!dossier || typeof dossier !== "object") throw new Error("dossier.json did not parse");
if (!Array.isArray(dossier.images) || dossier.images.length !== shots.length) {
  throw new Error(`dossier lists ${dossier.images?.length ?? 0} images, expected ${shots.length}`);
}

console.log(`wrote ${outDir} (app/, screenshots/, dossier.json)`);
console.log(`verified ${outDir}: ${readdirSync(join(outDir, "app")).length} app files, ${shots.length} screenshots, dossier ok`);
