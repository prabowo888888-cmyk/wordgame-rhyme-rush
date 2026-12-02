// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh game with a fixed script of guesses, so the frame
// is what a short game really looks like and the same seed always gives the
// same frame. The clock is frozen while staging, so the timer never runs out
// mid-screenshot. Scripts read the round's own rhyme list, so they hit
// whatever seed word the deal hands out.

import { createGame, submitGuess, tickClock } from './game.js';
import { SCREEN_END, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/** A word that rhymes with nothing in the book, for the play scene's miss. */
const MISS_WORD = 'zebra';

/**
 * Stage `name` on a fresh game and return the screen to paint and the best
 * score to show. The play scene leaves a rhyme half-typed in the input box;
 * the end scene plays every round out to the final score.
 */
export function stageShot(name, random) {
  const game = createGame(random);
  if (name !== 'play' && name !== 'end') {
    return { game, screen: SCREEN_TITLE };
  }
  if (name === 'play') {
    const rhymes = game.round.reachable;
    const bonusWord = rhymes.find((word) => game.round.bonus !== null && word.includes(game.round.bonus));
    const plainWord = rhymes.find((word) => word !== bonusWord);
    if (bonusWord !== undefined) submitGuess(game, bonusWord);
    if (plainWord !== undefined) submitGuess(game, plainWord);
    submitGuess(game, MISS_WORD);
    const nextWord = rhymes.find((word) => !game.found.includes(word)) ?? '';
    game.timeLeft = 32;
    return { game, screen: SCREEN_PLAY, typed: nextWord };
  }
  while (!game.over) {
    const rhymes = game.round.reachable;
    for (const word of rhymes.slice(0, 7)) submitGuess(game, word);
    game.timeLeft = 0.5;
    tickClock(game, 1);
  }
  return { game, screen: SCREEN_END };
}
