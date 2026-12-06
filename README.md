# One-Sentence Moon Restaurant Review

[[![make.fun](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[[![Rank](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/rizalarkana77/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[[![Reward](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/rizalarkana77/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)

Entry for the [make.fun](https://make.fun) competition
[u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba):
one sentence reviewing the Moon as a restaurant, as if the critic had
just eaten there, in at most 240 characters.

## The entry

> Three stars for the room, none for the kitchen: book the Moon for the
> Earthrise and the cathedral silence, forgive the grey-dust tasting menu
> and a waiter who drifted off mid-order, but eat before you leave Earth.

A stated rating and verdict up front, detail that only fits the Moon
(the Earthrise, the silence, the dust menu, the drifting waiter), and
the recommendation saved for the final clause.

## How it runs

`main.ts` (Node 22, standard library only) validates the sentence
against the gate's rules (1–240 characters, not only white space,
exactly one sentence), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`,
and verifies the written bytes with a SHA-256 hash, so both grader
runs produce identical output.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`. By entering, the entrant grants make.fun the free,
perpetual, worldwide, non-exclusive licence described in the competition
rules to show and publish the text.
