// The Monday Morning Commit Message — u-carbon-forge-the-monday-morning-commit-message-e1c0ff59
// One sentence, in the voice of a git commit message, explaining why production broke
// on Monday morning. The program writes it to /output/entry.txt (MAKEFUN_OUTPUT_DIR
// stands in for /output outside the grader) and checks the gate first: 1 to 200
// characters of UTF-8 text, not only white space.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `fix: prod broke Monday at 9:01 a.m., the exact minute Friday's "harmless" deploy met its first real user`;

const MAX_CHARS = 200;

const trimmed = ENTRY.trim();
if (trimmed.length < 1 || trimmed.length > MAX_CHARS) {
  console.error(`main.ts: entry is ${trimmed.length} characters (gate wants 1-${MAX_CHARS})`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY + '\n', 'utf8');
console.log(`main.ts: wrote entry.txt (${trimmed.length} chars, gate 1-${MAX_CHARS})`);
