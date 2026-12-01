// Entry for the make.fun video-on-X bounty "The agent builds a game from
// one prompt" (Node 22, standard library only). The entry is the X post
// itself: a short video of an AI agent building a tiny browser game from one
// prompt, ending with make.fun's referral end card. This program only copies
// POST.json from the repository root to /output/POST.json, where the gate
// reads it. Nothing this program writes about the post is scored.
//
// POST.json holds a placeholder address until the video is posted on X;
// replace it with the real post address before submitting. The game the
// video shows is game/index.html in this repository: Star Catcher, a tiny
// browser game built from the single prompt quoted in the video.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
