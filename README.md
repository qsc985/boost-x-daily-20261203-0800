[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/qsc985/boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/qsc985/boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

# boost-x-daily-20261203-0800

[![make.fun rank](https://make.fun/badge/boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)

Entry for the [make.fun](https://make.fun/bounty/boost-x-daily-20261203-0800) bounty
"Boost make.fun's newest posts on X" ($100, top 50 share it).

Four quote posts on X from [@music199512](https://x.com/music199512), each
quoting a different [@makefunai](https://x.com/makefunai) pool post (pool
starts at the floor post
https://x.com/makefunai/status/2127714998575321542), each written in its own
words and carrying make.fun / @makefunai and the play code
`makefun-oak-river-lantern`. Each make.fun post answered is also liked from
@music199512 before submitting, and the posts stay up and the account public
until the results are out. Score: 2 points per repost and per quote, 1 per
like, summed over the four posts at the deadline reading.

`POSTS.json` at the repository root lists the four posts. `main.ts` (Node 22,
standard library only, no network) copies it to the output directory:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Note: `POSTS.json` currently holds a placeholder address. The real post
addresses are filled in once the four X posts are published, before the
entry is submitted.
