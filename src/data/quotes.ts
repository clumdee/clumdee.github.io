export interface Quote {
  text: string;
  author: string;
}

// Local curated quote list — zero external API dependency, zero layout shift.
export const CURATED_QUOTES: Quote[] = [
  {
    text: 'What I cannot create, I do not understand.',
    author: 'Richard P. Feynman',
  },
  {
    text: 'All models are wrong, but some are useful.',
    author: 'George E. P. Box',
  },
  {
    text: 'Simplicity is prerequisite for reliability.',
    author: 'Edsger W. Dijkstra',
  },
  {
    text: 'The purpose of computing is insight, not numbers.',
    author: 'Richard Hamming',
  },
  {
    text: 'In theory, theory and practice are the same. In practice, they are not.',
    author: 'Attributed to Jan L. A. van de Snepscheut',
  },
  {
    text: 'Study hard what interests you the most in the most undisciplined, irreverent and original manner possible.',
    author: 'Richard P. Feynman',
  },
  {
    text: 'An approximate answer to the right problem is worth a good deal more than an exact answer to an approximate problem.',
    author: 'John Tukey',
  },
  {
    text: 'Everything should be made as simple as possible, but not simpler.',
    author: 'Albert Einstein',
  },
  {
    text: 'Make it work, make it right, make it fast.',
    author: 'Kent Beck',
  },
  {
    text: 'The best way to predict the future is to invent it.',
    author: 'Alan Kay',
  },
  {
    text: 'Somewhere, something incredible is waiting to be known.',
    author: 'Carl Sagan',
  },
  {
    text: 'Not all those who wander are lost.',
    author: 'J. R. R. Tolkien',
  },
];

/** Deterministic pick per slug so SSR/static output has zero CLS, with optional shuffle. */
export function getQuoteForSlug(slug: string): Quote {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return CURATED_QUOTES[hash % CURATED_QUOTES.length];
}
