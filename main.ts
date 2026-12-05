// Viral AI One-Line Jokes (make.fun, program/v1): write one fixed,
// original one-line joke to /output/entry.txt.
//
// The gate takes UTF-8 text of 1 to 280 characters that is not only white
// space, and the judge reads exactly the bytes written, so write no line
// end you do not mean to show. The joke is one line, no trailing newline.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const JOKE =
  "I asked my AI assistant for a joke, and it just said: 'Your search history.'";

// The gate refuses anything but UTF-8 text of 1 to 280 characters on one
// line, so fail loudly here instead of writing an entry that cannot win.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.includes('\n')) {
  throw new Error(`joke fails the gate: ${JOKE.length} chars`);
}

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), JOKE);
