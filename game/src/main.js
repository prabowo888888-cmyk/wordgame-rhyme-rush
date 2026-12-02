// Boot and the one loop: the round clock ticks once a second, guesses arrive
// from the keyboard or the Submit button, and the renderer paints what is
// there. The game moves between three screens: title, play and end.
//
// ?seed=N fixes the deal of rounds. ?shot=start|play|end (with &seed=N)
// stages that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.

import { BEST_KEY, ROUND_SECONDS } from './config.js';
import { createRandom } from './random.js';
import { createGame, submitGuess, tickClock } from './game.js';
import { renderEnd, renderPlay, renderTitle, SCREEN_END, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const status = document.getElementById('status');
const input = document.getElementById('guess-input');
const submitButton = document.getElementById('guess-submit');
const startButton = document.getElementById('start-button');
const againButton = document.getElementById('again-button');

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

/** Screen readers (and anyone watching the page's text) hear the screen changes and each guess. */
function announce(message) {
  status.textContent = message;
}

function runShot(name) {
  const scene = stageShot(name, createRandom(seed));
  const best = scene.screen === SCREEN_END
    ? Math.max(readBest(), scene.game.score)
    : readBest();
  function paint() {
    if (scene.screen === SCREEN_TITLE) renderTitle(best);
    else if (scene.screen === SCREEN_PLAY) {
      renderPlay(scene.game, best);
      if (scene.typed !== undefined) input.value = scene.typed;
    } else renderEnd(scene.game, best);
  }
  paint();
  requestAnimationFrame(() => {
    paint();
    window.__shotReady = true;
  });
}

function runGame() {
  let game = createGame(createRandom(seed));
  let screen = SCREEN_TITLE;
  let best = readBest();
  let lastTick = performance.now();

  function startGame() {
    game = createGame(createRandom(Math.floor(Math.random() * 4294967296)));
    screen = SCREEN_PLAY;
    input.value = '';
    input.focus();
    announce(`Round 1. Rhyme with ${game.round.entry.seed}. ${ROUND_SECONDS} seconds.`);
  }

  function endGame() {
    screen = SCREEN_END;
    if (game.score > best) {
      best = game.score;
      saveBest(best);
    }
    renderEnd(game, best);
    announce(`Time's up. Score ${game.score}.`);
  }

  function sendGuess() {
    if (screen !== SCREEN_PLAY) return;
    const feedback = submitGuess(game, input.value);
    input.value = '';
    input.focus();
    renderPlay(game, best);
    if (feedback.verdict === 'hit' || feedback.verdict === 'bonus-hit') {
      announce(`${feedback.word} rhymes. ${feedback.points} points.`);
    } else if (feedback.verdict !== 'empty') {
      announce(feedback.word ? `${feedback.word} is not a rhyme.` : 'Type a word first.');
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (screen !== SCREEN_PLAY) return;
    if (now - lastTick >= 1000) {
      lastTick = now;
      tickClock(game, 1);
      if (game.over) {
        endGame();
        return;
      }
      renderPlay(game, best);
    }
  }

  startButton.addEventListener('click', () => {
    startGame();
    renderPlay(game, best);
  });
  againButton.addEventListener('click', () => {
    startGame();
    renderPlay(game, best);
  });
  submitButton.addEventListener('click', sendGuess);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') sendGuess();
  });

  // Leaving the tab pauses the clock rather than letting seconds run unseen.
  document.addEventListener('visibilitychange', () => {
    lastTick = performance.now();
  });

  renderTitle(best);
  announce('Rhyme Rush. Press Start or click to play.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
