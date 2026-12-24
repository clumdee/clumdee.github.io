export const SITE = {
  title: "Tua's Random Walk",
  description:
    'Notes on plasmonics, optics, software engineering, and data/ML — by Chatdanai (Tua) Lumdee.',
  author: 'Chatdanai Lumdee',
  url: import.meta.env.PUBLIC_SITE_URL || 'https://chatdanailumdee.com',
  isProd: import.meta.env.PUBLIC_SITE_ENV === 'production',
  defaultOgImage: '/static/img/SOM.png',
  social: {
    email: 'chatdanai.l@gmail.com',
    github: 'https://github.com/clumdee',
    linkedin: 'https://www.linkedin.com/in/chatdanai-lumdee/',
    googlescholar: 'https://scholar.google.com/citations?user=TmGkgT4AAAAJ',
    cv: '/static/etc/ChatdanaiLumdee_202506.pdf',
  },
  analytics: {
    ga4Id: 'G-NG12M3TDGG',
    googleAdsId: 'AW-16846140344',
    googleAdsConversion: 'AW-16846140344/itOgCOnf-r0aELjn7uA-',
    adsenseClient: 'ca-pub-1469161366135496',
  },
} as const;

export type CategorySlug = 'coding' | 'optics' | 'random';

export const CATEGORIES: Record<
  CategorySlug,
  {
    label: string;
    title: string;
    description: string;
    intro: string;
    quote: string;
    quoteAuthor?: string;
    cardHeadline: string;
    cardImage: string;
    cardAlt: string;
  }
> = {
  optics: {
    label: 'Optics',
    title: 'Optics',
    description: 'Optics, plasmonics, and photonics projects and interactive physics demos.',
    intro: 'Photonics demos and notes from my physics days — light, matter, and the tools I used.',
    quote: 'And God said, Let there be light: and there was light.',
    quoteAuthor: 'Genesis 1:3',
    cardHeadline: 'Let there be light',
    cardImage: '/static/img/nearfieldChirality.gif',
    cardAlt: 'Optics — near-field optical chirality simulation',
  },
  coding: {
    label: 'Coding',
    title: 'Coding',
    description: 'Coding, programming, data science, and cloud/ML projects.',
    intro: 'Notes on programming, data science, and small ML / web projects — mostly in Python.',
    quote:
      '99 little bugs in the code. 99 little bugs in the code.\nTake one down, patch it around. 127 little bugs in the code …',
    cardHeadline: 'Did you try to restart?',
    cardImage: '/static/img/SOM.png',
    cardAlt: 'Coding — self-organizing map visualization',
  },
  random: {
    label: 'Random Walk',
    title: 'Random Walk',
    description: 'Random events, reflections, and experiments that compose a journey.',
    intro: "Things that don't fit neatly into a single category.",
    quote:
      "You can't connect the dots looking forward;\nyou can only connect them looking backwards.",
    quoteAuthor: 'Steve Jobs',
    cardHeadline: 'Connecting the dots',
    cardImage: '/static/img/mapTH.png',
    cardAlt: 'Random walk — notes and reflections',
  },
};
