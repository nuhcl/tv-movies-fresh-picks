/**
 * data.js — Mock data mirroring TMDB API response shape.
 *
 * TO WIRE UP TMDB LATER:
 * Replace the MOCK_DATA object below with real fetch() calls to:
 *   https://api.themoviedb.org/3/tv/on_the_air
 *   https://api.themoviedb.org/3/movie/now_playing
 * using your TMDB_API_KEY. The field names used in app.js
 * match TMDB's response shape exactly, so the swap is minimal.
 *
 * TMDB poster base URL: https://image.tmdb.org/t/p/w342{poster_path}
 */

const TMDB_IMG = 'https://image.tmdb.org/t/p/w342';

// Streaming window estimates by distributor (days from theater release)
const DISTRIBUTOR_WINDOWS = {
  'Universal':  45,
  'Warner':     45,
  'Paramount':  45,
  'Sony':       75,
  'Disney':     89,
  'A24':       100,
  'Netflix':     0,  // day-and-date or N/A
  'Apple':      45,
  'Amazon':     45,
  'default':    75,
};

function estimateStreamingDate(theaterDateStr, distributor) {
  if (!theaterDateStr) return null;
  const days = DISTRIBUTOR_WINDOWS[distributor] || DISTRIBUTOR_WINDOWS['default'];
  const release = new Date(theaterDateStr);
  const est = new Date(release.getTime() + days * 24 * 60 * 60 * 1000);
  const now = new Date();
  if (est < now) return 'available now or soon';
  const diff = Math.round((est - now) / (1000 * 60 * 60 * 24));
  if (diff < 14)  return 'streaming in ~' + diff + ' days';
  if (diff < 45)  return 'streaming in ~' + Math.round(diff / 7) + ' weeks';
  const months = Math.round(diff / 30);
  return 'est. streaming in ~' + months + ' month' + (months !== 1 ? 's' : '');
}

const MOCK_DATA = {
  tv: [
    {
      id: 1,
      title: 'Severance',
      genre: 'Drama · Sci-Fi',
      poster_path: '/nOYPNRdzoNZNnOYPDEBPlVhSVb.jpg',
      rt_score: 97,
      audience_score: 91,
      platform: 'Apple TV+',
      status: 'airing',
      badge_label: 'Airing · Fridays',
      season: 2,
      episode_count: 10,
      season_start: '2025-01-17',
      season_end: '2025-03-21',
      synopsis: 'Mark leads a group of Lumon employees who\'ve had their work and personal memories surgically divided. Season 2 sees the severed floor beginning to push back against Lumon\'s control.',
    },
    {
      id: 2,
      title: 'Adolescence',
      genre: 'Crime · Drama',
      poster_path: '/jbOSFFgQFJnOBMgGNOiRMoMmFCf.jpg',
      rt_score: 99,
      audience_score: 94,
      platform: 'Netflix',
      status: 'complete',
      badge_label: 'All 4 eps available',
      season: 1,
      episode_count: 4,
      season_start: '2025-03-13',
      season_end: '2025-04-03',
      synopsis: 'A 13-year-old boy is arrested for a violent crime. Each of the four episodes is filmed in a single unbroken take, following different people connected to the case.',
    },
    {
      id: 3,
      title: 'The Pitt',
      genre: 'Medical · Drama',
      poster_path: '/jLLtx3nTRSLZm9fGPuOBBjrKGhq.jpg',
      rt_score: 98,
      audience_score: 95,
      platform: 'Max',
      status: 'airing',
      badge_label: 'Airing · Thursdays',
      season: 1,
      episode_count: 15,
      season_start: '2025-01-09',
      season_end: '2025-03-27',
      synopsis: 'Each episode covers one real-time hour inside a Pittsburgh ER on the worst night of the year. No shortcuts, no miracles — just the relentless work of trauma medicine.',
    },
    {
      id: 4,
      title: 'The White Lotus',
      genre: 'Anthology · Drama',
      poster_path: '/kHf1JjlQCFBqxt4idgbczqXPSFH.jpg',
      rt_score: 88,
      audience_score: 79,
      platform: 'Max',
      status: 'airing',
      badge_label: 'Airing · Sundays',
      season: 3,
      episode_count: 8,
      season_start: '2025-02-16',
      season_end: '2025-04-06',
      synopsis: 'Thailand resort, new guests, new secrets. Season 3 leans into Eastern spirituality and the violent collision of wealth with mortality.',
    },
    {
      id: 5,
      title: 'Dune: Prophecy',
      genre: 'Sci-Fi · Epic',
      poster_path: '/jBBZSfNXFuJmRCr9BXiK5VpRMjN.jpg',
      rt_score: 74,
      audience_score: 70,
      platform: 'Max',
      status: 'complete',
      badge_label: 'All 6 eps available',
      season: 1,
      episode_count: 6,
      season_start: '2024-11-17',
      season_end: '2024-12-22',
      synopsis: '10,000 years before Paul Atreides, the Harkonnen sisters navigate empire, prophecy, and the founding of the Bene Gesserit sisterhood.',
    },
    {
      id: 6,
      title: 'Andor',
      genre: 'Sci-Fi · Thriller',
      poster_path: '/59SVNwLfoMnZPPB6ukW6dlPxAdI.jpg',
      rt_score: 96,
      audience_score: 91,
      platform: 'Disney+',
      status: 'soon',
      badge_label: 'Coming Apr 22',
      season: 2,
      episode_count: 12,
      season_start: '2025-04-22',
      season_end: null,
      synopsis: 'The final season covers the four years leading directly into Rogue One, completing Cassian Andor\'s transformation into a rebel willing to die for the cause.',
    },
  ],

  movies: [
    {
      id: 101,
      title: 'The Brutalist',
      genre: 'Drama · Historical',
      poster_path: '/9OHiKMlvAuGxAqGE3SZJUH7n2B7.jpg',
      rt_score: 89,
      audience_score: 79,
      runtime_label: '3h 35m',
      distributor: 'Universal',
      status: 'theater',
      badge_label: 'In theaters',
      theater_date: '2024-12-20',
      platform: null,
      synopsis: 'A Hungarian-Jewish architect flees post-war Europe for America, rebuilding his career under the patronage of a wealthy Pennsylvania industrialist.',
    },
    {
      id: 102,
      title: 'A Complete Unknown',
      genre: 'Biopic · Music',
      poster_path: '/b3A4FQXPB8sXnR3PV5BKqKjYg7N.jpg',
      rt_score: 82,
      audience_score: 93,
      runtime_label: '2h 21m',
      distributor: 'Sony',
      status: 'theater',
      badge_label: 'In theaters',
      theater_date: '2024-12-25',
      platform: null,
      synopsis: 'Timothée Chalamet as Bob Dylan\'s rise in the early \'60s NYC folk scene — from unknown arrival to his controversial electric pivot at Newport.',
    },
    {
      id: 103,
      title: 'Anora',
      genre: 'Comedy · Drama',
      poster_path: '/2GGE7FtJiNQnBE1Jb5RNqHs7W8Q.jpg',
      rt_score: 95,
      audience_score: 73,
      runtime_label: '2h 19m',
      distributor: 'A24',
      status: 'streaming',
      badge_label: 'Streaming now',
      theater_date: '2024-10-18',
      platform: 'MGM+',
      synopsis: 'A young sex worker marries the son of a Russian oligarch. When his parents find out, her fairy tale unravels fast. Palme d\'Or winner from Sean Baker.',
    },
    {
      id: 104,
      title: 'Conclave',
      genre: 'Thriller · Drama',
      poster_path: '/m9aTZfBWPQ3FXS5aFmImBgk7pzF.jpg',
      rt_score: 92,
      audience_score: 87,
      runtime_label: '2h 0m',
      distributor: 'Amazon',
      status: 'streaming',
      badge_label: 'Streaming now',
      theater_date: '2024-10-25',
      platform: 'Amazon Prime',
      synopsis: 'When the Pope dies unexpectedly, the cardinal running the conclave uncovers a secret that could shake the Catholic Church to its foundations.',
    },
    {
      id: 105,
      title: 'Sinners',
      genre: 'Horror · Period thriller',
      poster_path: '/qTxAsSTHMuMWuXvB57LbQcVAqGS.jpg',
      rt_score: 99,
      audience_score: null,
      runtime_label: '2h 17m',
      distributor: 'Warner',
      status: 'soon',
      badge_label: 'Opens Apr 18',
      theater_date: '2025-04-18',
      platform: 'Max (expected)',
      synopsis: 'Twin brothers return to the Mississippi Delta in the 1930s to open a juke joint — only to attract something far more dangerous than the law.',
    },
    {
      id: 106,
      title: 'Materialists',
      genre: 'Romance · Drama',
      poster_path: '/cRjsJM4FGnSGPJqHFAB6AAGSF4R.jpg',
      rt_score: null,
      audience_score: null,
      runtime_label: 'TBD',
      distributor: 'A24',
      status: 'soon',
      badge_label: 'Opens Jun 13',
      theater_date: '2025-06-13',
      platform: null,
      synopsis: 'From the director of Past Lives — a matchmaker caught between a wealthy client and her struggling ex. Dakota Johnson, Chris Evans, Pedro Pascal.',
    },
  ]
};
