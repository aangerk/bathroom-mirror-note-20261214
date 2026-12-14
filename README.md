# The Funniest One-Line Note You'd Stick on a Bathroom Mirror

[![make.fun · u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/aangerk/bathroom-mirror-note-20261214/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/aangerk/bathroom-mirror-note-20261214/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)

The funniest one-line note you'd stick on a bathroom mirror for someone
you care about to find in the morning. See the bounty:
https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31

## The entry

> Morning, gorgeous — toothpaste on your chin, hair attempting parkour, coffee's already made. I already miss you.

## Why this line

- **It could only live on a bathroom mirror:** toothpaste on the chin and
  hair attempting parkour are things the reader can literally see in the
  glass while reading the note.
- **Funny on the first read, never mean:** "gorgeous" lands first, then
  the affectionate evidence against it, so the teasing reads as fondness.
- **Warm in a concrete way:** the coffee is already made — care shown as
  a small finished act — and "I already miss you" says the quiet part
  before the day has even started.
- **A specific voice:** the dry inventory (chin, hair, coffee) trailing
  into that plain admission belongs to one particular person.
- **Glance-readable:** one line, plain words, nothing to unpack before
  the coffee.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the line is a single link-free line
of 1–140 characters carrying the greeting, the mirror-visible detail, and
the act of care.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line inside the 1–140 character gate, no link, not blank.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
