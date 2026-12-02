// The rhyme book: every seed word a round can rhyme with, and the words that
// truly rhyme with it. Each list is the whole answer set for its round, so a
// round's "found X of Y" count is honest and every rhyme is reachable.

export const RHYME_BOOK = [
  {
    seed: 'LIGHT',
    rhymes: ['night', 'bright', 'flight', 'right', 'sight', 'tight', 'white', 'kite', 'bite', 'height', 'might', 'quite', 'fight', 'slight', 'delight', 'sprite'],
  },
  {
    seed: 'DAY',
    rhymes: ['say', 'play', 'way', 'stay', 'bay', 'clay', 'gray', 'hay', 'jay', 'lay', 'may', 'pay', 'ray', 'spray', 'tray', 'away'],
  },
  {
    seed: 'STAR',
    rhymes: ['car', 'far', 'bar', 'jar', 'scar', 'guitar', 'tar', 'par', 'spar', 'bazaar', 'cigar', 'avatar'],
  },
  {
    seed: 'CAT',
    rhymes: ['bat', 'hat', 'mat', 'rat', 'sat', 'pat', 'flat', 'chat', 'that', 'fat', 'spat', 'brat', 'gnat'],
  },
  {
    seed: 'MOON',
    rhymes: ['soon', 'noon', 'spoon', 'boon', 'croon', 'dune', 'june', 'prune', 'tune', 'balloon', 'lagoon', 'cocoon'],
  },
  {
    seed: 'KING',
    rhymes: ['ring', 'sing', 'wing', 'thing', 'spring', 'swing', 'bring', 'sting', 'string', 'fling', 'cling'],
  },
  {
    seed: 'BALL',
    rhymes: ['call', 'fall', 'hall', 'tall', 'wall', 'small', 'mall', 'crawl', 'stall', 'all', 'install', 'recall'],
  },
  {
    seed: 'FIRE',
    rhymes: ['higher', 'wire', 'tire', 'liar', 'buyer', 'prior', 'dryer', 'flyer', 'dire', 'mire', 'sire', 'choir'],
  },
  {
    seed: 'BOOK',
    rhymes: ['look', 'cook', 'hook', 'shook', 'took', 'brook', 'crook', 'nook', 'rook', 'outlook'],
  },
  {
    seed: 'RAIN',
    rhymes: ['pain', 'gain', 'main', 'train', 'brain', 'chain', 'plain', 'stain', 'vain', 'drain', 'grain', 'sprain', 'explain', 'complain'],
  },
  {
    seed: 'BLUE',
    rhymes: ['true', 'clue', 'glue', 'shoe', 'flew', 'grew', 'knew', 'through', 'crew', 'zoo', 'two', 'do', 'who', 'new', 'chew', 'stew', 'view', 'few'],
  },
  {
    seed: 'SNOW',
    rhymes: ['go', 'no', 'so', 'low', 'slow', 'grow', 'show', 'blow', 'flow', 'throw', 'toe', 'though', 'dough', 'crow', 'bow', 'glow', 'below', 'mow', 'tow'],
  },
];

/** How many rhymes the book holds for one seed word. */
export function rhymeCount(entry) {
  return entry.rhymes.length;
}
