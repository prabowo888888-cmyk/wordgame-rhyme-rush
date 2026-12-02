// The game itself: rounds, guesses and scoring. No DOM here — render.js paints
// whatever this state holds, so the screenshot scenes can drive the same rules
// a player drives with the keyboard.
//
// The twist: every round names a BONUS letter and a BANNED letter. A rhyme
// containing the bonus letter scores double; a rhyme containing the banned
// letter is refused even though it rhymes. So the best rhymes are the ones
// that dodge one letter and chase another.

import {
  BASE_POINTS,
  BONUS_MULTIPLIER,
  POINTS_PER_EXTRA_LETTER,
  ROUNDS,
  ROUND_SECONDS,
  STREAK_STEP_POINTS,
} from './config.js';
import { RHYME_BOOK } from './rhymes.js';
import { pickOne, shuffled } from './random.js';

export const GUESS_HIT = 'hit';
export const GUESS_BONUS_HIT = 'bonus-hit';
export const GUESS_ALREADY = 'already';
export const GUESS_BANNED = 'banned';
export const GUESS_MISS = 'miss';
export const GUESS_EMPTY = 'empty';

/**
 * Pick the round's bonus and banned letters from its rhyme list. The bonus
 * letter is one that shows up in at least three rhymes, so doubling is
 * reachable; the banned letter shows up in two to five rhymes and never in
 * the seed word itself, so it blocks some rhymes without blocking the round.
 */
export function chooseRoundLetters(random, entry) {
  const counts = new Map();
  for (const word of entry.rhymes) {
    for (const letter of new Set(word)) {
      counts.set(letter, (counts.get(letter) ?? 0) + 1);
    }
  }
  const seedLetters = new Set(entry.seed.toLowerCase());
  const bonusPool = [...counts.entries()]
    .filter(([, count]) => count >= 3)
    .map(([letter]) => letter);
  const bannedPool = [...counts.entries()]
    .filter(([letter, count]) => count >= 2 && count <= 5 && !seedLetters.has(letter))
    .map(([letter]) => letter);
  const bonus = bonusPool.length > 0 ? pickOne(random, bonusPool) : null;
  let banned = bannedPool.length > 0 ? pickOne(random, bannedPool) : null;
  if (banned !== null && banned === bonus) banned = null;
  return { bonus, banned };
}

/** Rhymes of this round that do not carry the banned letter: the reachable set. */
export function reachableRhymes(entry, banned) {
  if (banned === null) return entry.rhymes;
  return entry.rhymes.filter((word) => !word.includes(banned));
}

/** Create a fresh game for `random`'s deal of rounds. */
export function createGame(random) {
  const deal = shuffled(random, RHYME_BOOK).slice(0, ROUNDS);
  const game = {
    random,
    deal,
    roundIndex: 0,
    round: null,
    found: [],
    score: 0,
    streak: 0,
    bestStreak: 0,
    totalFound: 0,
    allFound: [],
    feedback: null,
    timeLeft: ROUND_SECONDS,
    over: false,
  };
  startRound(game);
  return game;
}

/** Open the next round of `game` (or end the game when the deal runs out). */
export function startRound(game) {
  if (game.roundIndex >= game.deal.length) {
    game.over = true;
    game.round = null;
    return;
  }
  const entry = game.deal[game.roundIndex];
  const letters = chooseRoundLetters(game.random, entry);
  game.round = {
    entry,
    bonus: letters.bonus,
    banned: letters.banned,
    reachable: reachableRhymes(entry, letters.banned),
  };
  game.found = [];
  game.streak = 0;
  game.timeLeft = ROUND_SECONDS;
  game.feedback = null;
}

/**
 * Judge one typed word against the current round. Returns the verdict and,
 * on a hit, the points it earned. A hit also grows the streak; any other
 * verdict breaks it.
 */
export function submitGuess(game, rawWord) {
  const word = rawWord.trim().toLowerCase();
  if (game.over || game.round === null) return { verdict: GUESS_EMPTY, points: 0, word };
  if (word === '') return { verdict: GUESS_EMPTY, points: 0, word };
  const { entry, bonus, banned } = game.round;
  if (!entry.rhymes.includes(word)) {
    game.streak = 0;
    game.feedback = { verdict: GUESS_MISS, word, points: 0 };
    return game.feedback;
  }
  if (game.found.includes(word)) {
    game.streak = 0;
    game.feedback = { verdict: GUESS_ALREADY, word, points: 0 };
    return game.feedback;
  }
  if (banned !== null && word.includes(banned)) {
    game.streak = 0;
    game.feedback = { verdict: GUESS_BANNED, word, points: 0 };
    return game.feedback;
  }
  const isBonus = bonus !== null && word.includes(bonus);
  let points = BASE_POINTS + Math.max(0, word.length - 3) * POINTS_PER_EXTRA_LETTER;
  if (isBonus) points *= BONUS_MULTIPLIER;
  points += game.streak * STREAK_STEP_POINTS;
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  game.score += points;
  game.found.push(word);
  game.totalFound += 1;
  game.allFound.push(word);
  game.feedback = { verdict: isBonus ? GUESS_BONUS_HIT : GUESS_HIT, word, points };
  return game.feedback;
}

/** Tick the round clock down by `seconds`; move on when a round runs out. */
export function tickClock(game, seconds) {
  if (game.over || game.round === null) return;
  game.timeLeft -= seconds;
  if (game.timeLeft <= 0) {
    game.roundIndex += 1;
    startRound(game);
  }
}

/** The rank title for a finished game's total score. */
export function rankFor(score, ranks) {
  for (const rank of ranks) {
    if (score >= rank.min) return rank.title;
  }
  return ranks[ranks.length - 1].title;
}
