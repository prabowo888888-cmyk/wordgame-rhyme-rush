![Bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)
![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/prabowo888888-cmyk/wordgame-rhyme-rush/rank.svg)
![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/prabowo888888-cmyk/wordgame-rhyme-rush/reward.svg)

# Rhyme Rush

Rhyme Rush is a small timed word game with a twist I have not seen in other
rhyme games: every round bans one letter and rewards another. You get a big
seed word — LIGHT, MOON, FIRE — and forty-five seconds to type as many words
that rhyme with it as you can. A rhyme that carries the round's gold bonus
letter scores double, while a rhyme that carries the banned letter is refused
even though it rhymes. That one rule changes how you think: the obvious
rhymes are not always the good ones, because the best-scoring word is often
the one that dodges a letter and chases another. Chain hits into a streak and
each one pays a little more, so a hot run snowballs fast.

A full game is three rounds of forty-five seconds, each with a new seed word
and fresh bonus and banned letters, and it ends on a score screen with a rank
title, your best streak, and every rhyme you found. The whole game lives in
`game/` as plain static files — open `game/index.html` in desktop Chrome and
play with keyboard and mouse, no install and no network. Type a rhyme and
press Enter, or click SUBMIT; the game answers every guess out loud on
screen, green for a rhyme, gold for a bonus rhyme, red when a word misses or
trips the banned letter.

The code is split by job so each file does one thing: `src/rhymes.js` holds
the rhyme book, `src/game.js` holds the rounds and scoring, `src/render.js`
paints the screens, `src/shots.js` stages the three screenshot scenes, and
`src/main.js` boots the game and ticks the clock. `main.ts` at the root hands
the game in by copying `game/` and `screenshots/` to the output directory and
writing `dossier.json` with the vendored make.fun library.

Entry for the bounty [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).
