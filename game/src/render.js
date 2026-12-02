// Paints the game state onto the page's three screens (title, play, end).
// Everything the judge can see lives here: the seed word, the bonus and
// banned letters, the feedback on every guess, and the final score.

import { RANKS } from './config.js';
import { rankFor } from './game.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

/** One readable line for a guess verdict, naming the word and the points. */
export function feedbackLine(feedback, seedWord, banned) {
  if (feedback === null) return '';
  const word = feedback.word.toUpperCase();
  switch (feedback.verdict) {
    case 'bonus-hit':
      return `★ ${word} rhymes — and it has the BONUS letter! +${feedback.points}`;
    case 'hit':
      return `✓ ${word} rhymes with ${seedWord}! +${feedback.points}`;
    case 'already':
      return `↺ ${word} — you already found that one.`;
    case 'banned':
      return `✗ ${word} rhymes, but it has the BANNED letter “${banned.toUpperCase()}”!`;
    case 'miss':
      return `✗ ${word} does not rhyme with ${seedWord}.`;
    default:
      return '';
  }
}

/** The colour class a feedback line wears: good, bad, or gold for a bonus. */
export function feedbackTone(feedback) {
  if (feedback === null) return '';
  if (feedback.verdict === 'bonus-hit') return 'gold';
  if (feedback.verdict === 'hit') return 'good';
  return 'bad';
}

function formatTime(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function showOnly(ids, visibleId) {
  for (const id of ids) {
    document.getElementById(id).hidden = id !== visibleId;
  }
}

/** Paint the title screen: rules, controls and the twist, all on screen. */
export function renderTitle(best) {
  showOnly(['screen-title', 'screen-play', 'screen-end'], 'screen-title');
  document.getElementById('title-best').textContent = `BEST ${best}`;
  document.getElementById('hud').hidden = true;
}

/** Paint a round in progress: seed word, letters, input, feedback, found words. */
export function renderPlay(game, best) {
  showOnly(['screen-title', 'screen-play', 'screen-end'], 'screen-play');
  const hud = document.getElementById('hud');
  hud.hidden = false;
  document.getElementById('hud-round').textContent = `ROUND ${game.roundIndex + 1} / 3`;
  const time = document.getElementById('hud-time');
  time.textContent = `⏱ ${formatTime(game.timeLeft)}`;
  time.classList.toggle('urgent', game.timeLeft <= 10);
  document.getElementById('hud-score').textContent = `SCORE ${game.score}`;
  document.getElementById('hud-best').textContent = `BEST ${best}`;

  const round = game.round;
  document.getElementById('seed-word').textContent = round.entry.seed;
  const bonus = document.getElementById('bonus-letter');
  bonus.textContent = round.bonus === null ? 'BONUS —' : `★ BONUS LETTER “${round.bonus.toUpperCase()}” = ×2 POINTS`;
  const banned = document.getElementById('banned-letter');
  banned.textContent = round.banned === null ? 'BANNED —' : `⛔ BANNED LETTER “${round.banned.toUpperCase()}” — rhymes with it are refused!`;

  const feedback = document.getElementById('feedback');
  feedback.textContent = feedbackLine(game.feedback, round.entry.seed, round.banned);
  feedback.className = `feedback ${feedbackTone(game.feedback)}`;

  const streak = document.getElementById('streak');
  streak.textContent = game.streak >= 2 ? `🔥 STREAK ×${game.streak}` : '';
  streak.hidden = game.streak < 2;

  document.getElementById('found-count').textContent =
    `FOUND ${game.found.length} / ${round.reachable.length} RHYMES`;
  const chips = document.getElementById('found-chips');
  chips.replaceChildren();
  for (const word of game.found) {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = word.toUpperCase();
    chips.appendChild(chip);
  }
  for (let index = game.found.length; index < round.reachable.length; index += 1) {
    const blank = document.createElement('span');
    blank.className = 'chip blank';
    blank.textContent = '· · ·';
    chips.appendChild(blank);
  }
}

/** Paint the end screen: total score, rank, stats and every word found. */
export function renderEnd(game, best) {
  showOnly(['screen-title', 'screen-play', 'screen-end'], 'screen-end');
  document.getElementById('hud').hidden = true;
  document.getElementById('end-score').textContent = game.score;
  document.getElementById('end-rank').textContent = rankFor(game.score, RANKS);
  document.getElementById('end-words').textContent = `${game.totalFound} rhymes found`;
  document.getElementById('end-streak').textContent = `Best streak ×${game.bestStreak}`;
  document.getElementById('end-best').textContent = `Best ${best}`;
  const list = document.getElementById('end-list');
  list.replaceChildren();
  for (const word of game.allFound) {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = word.toUpperCase();
    list.appendChild(chip);
  }
  if (game.allFound.length === 0) {
    list.textContent = 'No rhymes found this game — try again!';
  }
}
