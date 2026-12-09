# Small Refactor, 214 Files, One Line

[![make.fun · u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7](https://make.fun/badge/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7.svg)](https://make.fun/bounty/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7)
[![rank](https://make.fun/badge/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7/bintangjayamanukan-ui/makefun-small-refactor-214/rank.svg)](https://make.fun/bounty/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7)
[![reward](https://make.fun/badge/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7/bintangjayamanukan-ui/makefun-small-refactor-214/reward.svg)](https://make.fun/bounty/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7)

Entry for the [make.fun](https://make.fun) bounty **"Small Refactor, 214 Files, One Line"** — a one-line entry that pretends to summarize a massive tidy-up across 214 files, while being the entire deliverable itself.

## The entry

> refactor: tidy up a few things — 214 files, +3,102/−2,987. No functional changes, promise! :)

Exactly 93 characters, one line — the "small refactor" in full.

## What `main.ts` does

`main.ts` (Node, no network needed at grading time) holds the entry as a constant, validates it (1–140 characters, single line, valid UTF-8, not only whitespace, starts with `refactor:`), then writes it to `entry.txt` inside `process.env.MAKEFUN_OUTPUT_DIR` (default `/output`). It throws an error if any validation fails.

## Run

```bash
MAKEFUN_OUTPUT_DIR=/tmp/mf-out-214 node main.ts
cat /tmp/mf-out-214/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
