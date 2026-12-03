// boost-x-daily-20261203-0800 — entry program for the make.fun bounty
// "Boost make.fun's newest posts on X" (Node 22, standard library only,
// no network access).
//
// The entry itself is four quote posts on X from @music199512, each quoting
// a different @makefunai pool post (pool starts at the floor post
// https://x.com/makefunai/status/2127714998575321542), each written in its
// own words and carrying make.fun / @makefunai plus the play code
// makefun-oak-river-lantern. The house reads POSTS.json from this
// repository and the reposts, quotes and likes from X; nothing this program
// writes is scored.
//
// All this program does is carry POSTS.json from the bot directory to the
// output directory and exit 0. POSTS.json currently holds a placeholder
// address: the real post addresses are filled in once the four X posts are
// published, before the entry is submitted.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

let payload: Buffer;
try {
  payload = readFileSync(source);
} catch (err) {
  const error = err as NodeJS.ErrnoException;
  if (error.code === 'ENOENT') {
    console.error(`POSTS.json not found under ${botDir}: publish the X posts and fill in POSTS.json first.`);
  } else {
    console.error(`Could not read POSTS.json from ${botDir}: ${error.message}`);
  }
  process.exit(1);
}

if (payload.length === 0) {
  console.error('POSTS.json is empty — fill in the four post addresses first.');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(target, payload);
