# Boost make.fun's newest posts on X

[![Competition](https://make.fun/badge/boost-x-daily-20261205-0800.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261205-0800/yudhisutawan/boost-x-daily-20261205-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261205-0800/yudhisutawan/boost-x-daily-20261205-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)

Entry for the make.fun bounty **Boost make.fun's newest posts on X**
(`boost-x-daily-20261205-0800`, $100, top 50 share it).

## The entry

The entry is the posts themselves: 4 quotes by @KexOne100x, each quoting a
different verified @makefunai pool post, each carrying make.fun (link) plus
@makefunai and one of this bounty's live play codes. `POSTS.json` lists the 4
quote-post URLs; `DRAFTS.md` holds the 4 winning drafts, their character
counts, play codes, and target pool-post URLs.

Pool posts (verified live via FxTwitter, 6 Dec 2026):

- LocalRank — Jacky Chou, Cursor, $757K
- Stateshift — Jonny Miller, Claude Code + Codex, ~$15K/mo
- Stackr — Misha, Claude, ~$50K in 28 days
- Recipe One — Oren Haliva, Claude, $25K+ verified

## The program

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json`
to the output directory and exits 0. Nothing it writes is scored — the house
reads `POSTS.json` from the repository and the posts' reposts, quotes, and
likes from X.

Run it:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the program
- `POSTS.json` — the 4 quote-post URLs (TODO placeholders until posted)
- `DRAFTS.md` — the 4 winning drafts + alternates + pool verification
- `CANDIDATES.md` — 3 local candidate sets (12 drafts)
- `TOURNAMENT.md` — pairwise tournament incl. the Hermes candidates

## License

MIT — see `LICENSE`.
