// Entry for "Boost make.fun's newest posts on X" (boost-x-daily-20261205-0800).
//
// The entry is the posts themselves: 4 quotes by @KexOne100x, each quoting a
// different verified @makefunai pool post, each carrying make.fun (link) plus
// @makefunai and one of this bounty's 4 live play codes. The posts' addresses
// live in POSTS.json; this program only copies that file byte-identically to
// the output directory, twice, with exit code 0 both times. Nothing it writes
// is scored - the house reads POSTS.json from the repository and the posts'
// reposts, quotes and likes from X via FxTwitter.
//
// Node 22, standard library only, no network. Outside the grader's sandbox:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

// POSTS.json placeholders ("TODO") are replaced by the main agent with the
// real quote-post URLs after posting from @KexOne100x and liking each pool
// post. Until then the file lists TODO entries and must not be submitted.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json"));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
