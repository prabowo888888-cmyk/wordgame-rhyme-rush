// A small seeded random generator (mulberry32), so ?seed=N always deals the
// same rounds: the same seed words, bonus letters and banned letters.

/** Build a generator from a 32-bit integer seed. */
export function createRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick one element of `items` using `random`. */
export function pickOne(random, items) {
  return items[Math.floor(random() * items.length)];
}

/** Shuffle a copy of `items` in place order, using `random`. */
export function shuffled(random, items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}
