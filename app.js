/**
 * app.js — Fresh Picks PWA
 *
 * Currently uses MOCK_DATA from data.js.
 * To switch to live TMDB data, replace loadContent() with
 * the TMDB fetch version commented at the bottom of this file.
 */

// ─── State ───────────────────────────────────────────────────────────────────
let tvFilter = 'all';
let movieFilter = 'all';

// ─── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateDateLabel();
  loadContent();
  maybeShowInstallBanner();
});

function updateDateLabel() {
  const el = document.getElementById('update-date');
  if (!el) return;
  const d = new Date();
  el.textContent = 'Updated ' + d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

// ─── Load ─────────────────────────────────────────────────────────────────────
function loadContent() {
  const main = document.getElementById('main-content');
  main.innerHTML = '<div class="loading-state"><div class="spinner"></div><p>Loading picks...</p></div>';

  // Simulate brief load (replace with real fetch when using TMDB)
  setTimeout(() => {
    renderAll(MOCK_DATA.tv, MOCK_DATA.movies);
  }, 400);
}

function renderAll(tvShows, movies) {
  const main = document.getElementById('main-content');
  main.innerHTML = '';

  main.appendChild(buildSection('TV', tvShows, 'tv', tvFilter, renderTVCard));
  main.appendChild(document.createElement('div')).className = 'section-divider';
  main.appendChild(buildSection('Movies', movies, 'movie', movieFilter, renderMovieCard));
}

// ─── Section Builder ──────────────────────────────────────────────────────────
function buildSection(label, items, key, activeFilter, cardRenderer) {
  const tabs = key === 'tv'
    ? [['all','All'], ['airing','Streaming now'], ['soon','Coming soon']]
    : [['all','All'], ['theater','In theaters'], ['streaming','Streaming'], ['soon','Coming soon']];

  const section = document.createElement('div');
  section.className = 'section';

  // Header
  const header = document.createElement('div');
  header.className = 'section-header';
  header.innerHTML = `<div class="section-title">${label}</div>`;
  section.appendChild(header);

  // Subtabs
  const subtabsEl = document.createElement('div');
  subtabsEl.className = 'subtabs';
  tabs.forEach(([val, name]) => {
    const btn = document.createElement('button');
    btn.className = 'subtab' + (val === activeFilter ? ' active' : '');
    btn.textContent = name;
    btn.onclick = () => {
      if (key === 'tv') tvFilter = val; else movieFilter = val;
      renderAll(MOCK_DATA.tv, MOCK_DATA.movies);
    };
    subtabsEl.appendChild(btn);
  });
  section.appendChild(subtabsEl);

  // Scroll row
  const row = document.createElement('div');
  row.className = 'scroll-row';

  const filtered = activeFilter === 'all' ? items : items.filter(i => i.status === activeFilter);

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = 'Nothing here right now.';
    section.appendChild(empty);
  } else {
    filtered.forEach(item => row.appendChild(cardRenderer(item)));
    section.appendChild(row);
  }

  return section;
}

// ─── TV Card ──────────────────────────────────────────────────────────────────
function renderTVCard(show) {
  const card = document.createElement('div');
  card.className = 'card';

  // Chip: season + episode count
  const chipText = 'S' + show.season + ' · ' + show.episode_count + ' eps';

  // Date range
  const dateRange = formatDateRange(show.season_start, show.season_end);

  card.innerHTML = `
    <div class="poster">
      ${posterImg(show.poster_path, show.title)}
      <div class="poster-gradient"></div>
      <div class="poster-chip">${chipText}</div>
      <div class="poster-label">
        <div class="poster-title">${show.title}</div>
        <div class="poster-genre">${show.genre}</div>
      </div>
    </div>
    <div class="card-meta">
      <div class="ratings-row">
        ${rtScoreBlock(show.rt_score)}
        ${show.audience_score !== null ? `<div class="sep"></div><div class="audience-score">🍿 ${show.audience_score}%</div>` : ''}
      </div>
      <div class="badge-row">
        <span class="badge badge-${show.status}">${show.badge_label}</span>
      </div>
      ${dateRange ? `<div class="meta-line">${dateRange}</div>` : ''}
      <div class="platform-line">${show.platform}</div>
      ${synopsisBlock(show.synopsis)}
    </div>
  `;

  wireToggle(card);
  return card;
}

// ─── Movie Card ───────────────────────────────────────────────────────────────
function renderMovieCard(movie) {
  const card = document.createElement('div');
  card.className = 'card';

  const streamEst = (movie.status === 'theater' || movie.status === 'soon') && movie.theater_date
    ? estimateStreamingDate(movie.theater_date, movie.distributor)
    : null;

  card.innerHTML = `
    <div class="poster">
      ${posterImg(movie.poster_path, movie.title)}
      <div class="poster-gradient"></div>
      <div class="poster-chip">${movie.runtime_label}</div>
      <div class="poster-label">
        <div class="poster-title">${movie.title}</div>
        <div class="poster-genre">${movie.genre}</div>
      </div>
    </div>
    <div class="card-meta">
      <div class="ratings-row">
        ${rtScoreBlock(movie.rt_score)}
        ${movie.audience_score !== null && movie.audience_score !== undefined
          ? `<div class="sep"></div><div class="audience-score">🍿 ${movie.audience_score}%</div>`
          : ''}
      </div>
      <div class="badge-row">
        <span class="badge badge-${movie.status}">${movie.badge_label}</span>
      </div>
      ${streamEst ? `<div class="stream-est">⏱ ${streamEst}</div>` : ''}
      ${movie.platform ? `<div class="platform-line">${movie.platform}</div>` : ''}
      ${synopsisBlock(movie.synopsis)}
    </div>
  `;

  wireToggle(card);
  return card;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function posterImg(path, title) {
  if (path) {
    return `<img src="${TMDB_IMG}${path}" alt="${title}" loading="lazy" onerror="this.style.display='none'" />`;
  }
  return `<div class="poster-fallback">🎬</div>`;
}

function rtScoreBlock(score) {
  if (score === null || score === undefined) {
    return `<div class="rt-block"><div class="rt-score" style="color:var(--text3)">🍅 —</div><div class="rt-label">not yet rated</div></div>`;
  }
  const color = score >= 60 ? 'var(--accent)' : 'var(--text3)';
  return `<div class="rt-block"><div class="rt-score" style="color:${color}">🍅 ${score}%</div><div class="rt-label">critics</div></div>`;
}

function synopsisBlock(text) {
  if (!text) return '';
  return `
    <span class="syn-toggle">synopsis ↓</span>
    <div class="syn-box">${text}</div>
  `;
}

function wireToggle(card) {
  const toggle = card.querySelector('.syn-toggle');
  const box = card.querySelector('.syn-box');
  if (!toggle || !box) return;
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = box.style.display === 'block';
    box.style.display = open ? 'none' : 'block';
    toggle.textContent = open ? 'synopsis ↓' : 'synopsis ↑';
  });
}

function formatDateRange(start, end) {
  if (!start) return null;
  const fmt = (s) => new Date(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  if (!end) return fmt(start) + ' – ongoing';
  return fmt(start) + ' – ' + fmt(end);
}

// ─── Install Banner ───────────────────────────────────────────────────────────
function maybeShowInstallBanner() {
  const isStandalone = window.navigator.standalone === true;
  const dismissed = sessionStorage.getItem('install-dismissed');
  if (isStandalone || dismissed) return;

  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (!isSafari || !isIOS) return;

  const banner = document.createElement('div');
  banner.className = 'install-banner';
  banner.innerHTML = `
    <div class="install-text">Add to Home Screen for the full app experience — tap <strong>Share</strong> then <strong>Add to Home Screen</strong>.</div>
    <button class="install-dismiss" onclick="dismissInstall(this)" aria-label="Dismiss">×</button>
  `;

  const main = document.getElementById('main-content');
  main.insertBefore(banner, main.firstChild);
}

function dismissInstall(btn) {
  sessionStorage.setItem('install-dismissed', '1');
  btn.closest('.install-banner').remove();
}


/* ═══════════════════════════════════════════════════════════════════════════
   TMDB LIVE DATA — uncomment and replace loadContent() when you have an API key
   ═══════════════════════════════════════════════════════════════════════════

const TMDB_KEY = 'YOUR_API_READ_ACCESS_TOKEN_HERE';
const TMDB_BASE = 'https://api.themoviedb.org/3';
const TMDB_HEADERS = {
  'Authorization': `Bearer ${TMDB_KEY}`,
  'accept': 'application/json'
};

async function loadContent() {
  const main = document.getElementById('main-content');
  main.innerHTML = '<div class="loading-state"><div class="spinner"></div><p>Loading picks...</p></div>';
  try {
    const [tvRes, movieNowRes, movieUpRes] = await Promise.all([
      fetch(`${TMDB_BASE}/tv/on_the_air?language=en-US&page=1`, { headers: TMDB_HEADERS }),
      fetch(`${TMDB_BASE}/movie/now_playing?language=en-US&page=1`, { headers: TMDB_HEADERS }),
      fetch(`${TMDB_BASE}/movie/upcoming?language=en-US&page=1`, { headers: TMDB_HEADERS }),
    ]);
    const [tvData, nowData, upData] = await Promise.all([tvRes.json(), movieNowRes.json(), movieUpRes.json()]);
    // Map TMDB shape to our card shape here, then call renderAll()
  } catch (err) {
    main.innerHTML = '<div class="loading-state"><p>Could not load content. Pull to refresh.</p></div>';
  }
}
*/
