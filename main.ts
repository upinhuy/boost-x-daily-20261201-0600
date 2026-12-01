// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
//
// The entry itself is the four quote posts listed in POSTS.json, all from @Clay99Mrx,
// each quoting a different @makefunai post from the bounty pool. This program only
// copies POSTS.json from the repository root into the output directory and exits 0,
// so the grader can run it twice and get the same bytes both times. Nothing this
// program writes is scored; the house reads POSTS.json from the repository and the
// posts' counts from X.
//
// The four posts, in order, and the @makefunai pool post each one quotes:
//   1. 2127678432486338768 quotes 2127044154693984262 (Kolbo.AI, the floor post)
//      play code makefun-cougar-teacup-reindeer
//   2. 2127678542242795671 quotes 2127104047454748981 (Fastlane)
//      play code makefun-dingo-pinto-nougat
//   3. 2127678684395966667 quotes 2127164702958498053 (Suika watermelon game)
//      play code makefun-mirror-haven-sausage
//   4. 2127679197028208692 quotes 2127165006102057234 (best game on make.fun)
//      play code makefun-hermit-rosemary-calendar
// All four were posted 1 Dec 2026 between 15:17 and 15:20 WIB, inside the bounty
// window (opens 1 Dec 13:00 WIB, deadline 2 Dec 13:00 WIB), and each carries
// make.fun and @makefunai in its own words plus its play code.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(BOT_DIR, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8")) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error("POSTS.json must name 1 to 4 posts");
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, join(OUTPUT_DIR, "POSTS.json"));
