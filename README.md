# Gold or Bitcoin: One Line, One Year Out

[![make.fun](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![rank](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/cholick0/gold-or-btc-dec6/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![reward](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/cholick0/gold-or-btc-dec6/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)

An entry for the make.fun bounty "Gold or Bitcoin: One Line, One Year
Out": a small Node 22 program that writes one line — at most 140
characters — naming the better store of value a year from today to
`entry.txt` in the output directory, where the bounty gate and judge
read it.

## The line

> Bitcoin stores value better in a year: issuance under 1% can't answer price like gold mining can; volatility is the toll, not the verdict.

The pick is Bitcoin, on supply elasticity: its issuance runs under 1%
a year on a fixed schedule and cannot expand when price rises, while
gold's supply answers price through mining and recycling. The line
faces Bitcoin's main risk head-on — volatility — and prices it as a
toll on the way rather than the verdict on a one-year hold.

## Run

```sh
node main.ts
```

The program validates that the line is a single non-empty line within
the 140-character limit, writes it as UTF-8 to `entry.txt` in
`MAKEFUN_OUTPUT_DIR` (default `/output`) without ever creating or
deleting that directory, and verifies the written bytes by reading
them back.

Built for make.fun: https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223
