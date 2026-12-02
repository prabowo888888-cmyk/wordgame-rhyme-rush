// Every tuning number and colour in one place. The stage is a fixed 1280x480
// logical area; the renderer scales it to the window, so no rule below depends
// on the screen size. Rhyme Rush is played in three timed rounds.

export const STAGE = { width: 1280, height: 480 };

/** How many rounds a full game lasts. */
export const ROUNDS = 3;

/** Seconds of rhyming per round. */
export const ROUND_SECONDS = 45;

/** Points for a rhyme, before length and bonus multipliers. */
export const BASE_POINTS = 10;

/** Extra points per letter beyond the first three of a found rhyme. */
export const POINTS_PER_EXTRA_LETTER = 2;

/** Multiplier when a rhyme contains the round's bonus letter. */
export const BONUS_MULTIPLIER = 2;

/** Extra points per step of a hit streak (0 on the first hit of a streak). */
export const STREAK_STEP_POINTS = 5;

/** Rank titles shown on the end screen, by total score. */
export const RANKS = [
  { min: 300, title: 'RHYME MASTER' },
  { min: 200, title: 'RHYME RANGER' },
  { min: 100, title: 'WORD WEAVER' },
  { min: 0, title: 'RHYME ROOKIE' },
];

export const PALETTE = {
  backdrop: '#171226',
  panel: '#221a38',
  panelEdge: '#3a2f5c',
  text: '#f5efe0',
  muted: '#a99fc0',
  accent: '#ff6b5e',
  gold: '#ffc94d',
  good: '#4ade80',
  bad: '#f87171',
  seed: '#7dd3fc',
  chip: '#2e2450',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'rhyme-rush.best';
