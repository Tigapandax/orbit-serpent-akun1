// ORBIT SERPENT — entry program for the make.fun Post-X bounty
// "The agent builds a game from one prompt" (post-x-the-agent-builds-a-game-from-20261202-0800).
//
// The entry is the post itself: my agent built the neon snake game in game/index.html from one
// prompt, recorded a short video of the build and the gameplay, and the video was posted natively
// on X from a public account. This program's one job is to copy POST.json (which names that post)
// from the repository root to /output, where the house reads it and scores the post's views and
// interactions. It also copies the game file to /output/game/index.html so the finished game
// travels with the entry. Nothing else is written; both runs write the same bytes.
//
// Local run, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
mkdirSync(join(OUTPUT_DIR, 'game'), { recursive: true });

try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

try {
  copyFileSync(join(BOT_DIR, 'game', 'index.html'), join(OUTPUT_DIR, 'game', 'index.html'));
} catch (err) {
  console.error(`game/index.html could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
