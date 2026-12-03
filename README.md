# SPLICE — the word-chain game

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/arash2105/best-word-game-01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/arash2105/best-word-game-01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Built for the [make.fun bounty "Build a Word Game People Want to Play"](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

Open `index.html` in any browser (double-click it). No install, no network, no accounts. Works offline. Keyboard and touch both work.

Terminal version: run `node main.ts` (Node 22 or newer) — the same game on the command line, with its own word list and the same scoring, levels, lives and timer.

## Rules

You are given a starting word (the *strand*). Every word you type must be a real dictionary word from the game's embedded list, 3–8 letters long, never repeated in the run — and it must **splice** onto the previous word: it has to contain a run of 2 or more letters (like `ON`, `STE`, `ING`) that also appears anywhere in the previous word. Longer shared runs score much more. Streaks multiply your score.

Each word has a timer (28 seconds on level 1, faster on higher levels). Running out of time costs a life. You have 3 lives. The goal is to splice 25 words and master the strand. Higher levels need longer words (level 3–4: at least 4 letters, level 5: at least 5).

## Controls

- Keyboard: type letters, `Enter` to submit, `Backspace` to delete.
- Mouse / touch: tap the on-screen keys.
- `💡 HINT` (−10 points): shows the first two letters of a word that splices.
- `⏭ SKIP` (−1 life): jumps to a new strand.
- `MENU`: back to the start screen.

## The heart of the word game

The previous word is not a hint you can ignore — it is the raw material you edit. Every move asks two questions at once: "is this a word?" and "where is the overlap?" Finding a shared pair of letters inside a word you already have is a genuinely different mental motion from guessing a hidden word or rearranging tiles, and the longer the overlap you find, the bigger the reward. The shared letters light up on the strand while you type, so every splice is visible the moment you see it.
