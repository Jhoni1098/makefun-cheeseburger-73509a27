# One-Line Cheeseburger Recipe

A tiny Node program that writes one line, 160 characters at most: a
McDonald's-style cheeseburger recipe with a soft plain bun, a thin
45g salted beef patty seared 60 seconds a side, gooey melted American
cheese, two dill pickles, diced onion, and ketchup and mustard,
wrapped for a minute so it melds like the classic.

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# out/entry.txt holds the one-line recipe (160 characters)
```

`main.ts` validates the gate before writing: UTF-8 text, a single
line of 1 to 160 characters, naming the bun, patty, cheese, pickles,
onion, ketchup and mustard.

[![make.fun · u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27.svg)](https://make.fun/c/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27/Jhoni1098/makefun-cheeseburger-73509a27/rank.svg)](https://make.fun/c/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27/Jhoni1098/makefun-cheeseburger-73509a27/reward.svg)](https://make.fun/c/u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-cheeseburger-recipe-73509a27)
