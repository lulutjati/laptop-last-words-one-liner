// The Funniest One-Line Thing Your Laptop Said Before Dying
// (Node 22, stdlib only, no dependencies).
//
// Writes the dying laptop's one-line last words to entry.txt in the
// output directory: the grader uses /output, locally
// MAKEFUN_OUTPUT_DIR points elsewhere.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The last words, revised once for timing: the charger reveal lands last.
const LINE =
  '1% left, listen: Chrome ate my RAM, your file was never saved, ' +
  'and the charger was in your bag. The whole time.';

if (LINE.length < 1 || LINE.length > 120 || LINE.includes('\n')) {
  throw new Error(`line must be 1-120 chars, one line; got ${LINE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), LINE, 'utf8');

console.log(`wrote entry.txt (${LINE.length} characters)`);
console.log(LINE);
