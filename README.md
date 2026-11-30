# The Monday Morning Commit Message

[![monday-morning-commit-message](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/HayaMax27/makefun-commit-message/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/HayaMax27/makefun-commit-message/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

One sentence, in the voice of a git commit message, explaining why production broke
on Monday morning:

> fix: prod broke Monday at 9:01 a.m., the exact minute Friday's "harmless" deploy met its first real user

`main.ts` writes the line to `/output/entry.txt` and checks the gate (1–200
characters) before writing.

Run it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
