# Funniest One-Line Programmer Horoscope

An entry for the make.fun competition **Funniest One-Line Programmer
Horoscope** (slug `u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7`):
a small program that writes one one-line horoscope for a programmer to
`/output/entry.txt`.

## The line

> Mercury is in retrograde, but it changes nothing: your code works on your machine, dies in production, and the stars are legally barred from explaining.

Inside the gate's 1–159 character limit. It opens in classic horoscope
voice, then undercuts the astrology itself: the cosmos is irrelevant because
the oldest mystery in programming — works here, dies in production — needs
no planetary help, and the stars plead legal immunity rather than explain it.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/ZKCLJW/programmer-horoscope/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/ZKCLJW/programmer-horoscope/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
