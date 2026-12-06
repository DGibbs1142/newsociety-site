// One real, live item per pillar on the homepage — today's actual top game,
// anime pick, trending title, fashion headline, chart track, and news
// headline, each linking to the same on-site detail breakdown as
// everywhere else. Deliberately a single lightweight fetch per pillar
// (not full grids) — this is a "the feed is alive right now" strip, not
// a duplicate of each pillar's own page.

async function homeLatestSports(){
  try{
    const leagues = [
      { path: 'basketball/nba', label: 'NBA' },
      { path: 'football/nfl', label: 'NFL' },
      { path: 'soccer/eng.1', label: 'Premier League' },
      { path: 'baseball/mlb', label: 'MLB' }
    ];
    const results = await Promise.all(leagues.map(l =>
      fetch(`https://site.api.espn.com/apis/site/v2/sports/${l.path}/scoreboard`)
        .then(r => r.ok ? r.json() : { events: [] })
        .then(d => (d.events || []).map(e => ({ ...e, leagueLabel: l.label, leaguePath: l.path })))
        .catch(() => [])
    ));
    const pool = results.flat();
    const event = pool.find(e => e.status?.type?.state === 'in') || pool[0];
    if(!event) return null;
    const statusText = `${event.leagueLabel} · ${event.status?.type?.shortDetail || event.status?.type?.description || ''}`;
    const comp = event.competitions?.[0];
    const home = comp?.competitors?.find(c => c.homeAway === 'home');
    return {
      pillar: 'Sports', title: event.name, status: statusText, imageUrl: home?.team?.logo || '',
      live: event.status?.type?.state === 'in',
      href: buildDetailLink({
        title: event.name, status: statusText, source: 'ESPN', url: event.links?.[0]?.href || '',
        espnId: event.id, espnPath: event.leaguePath, espnLeague: event.leagueLabel,
        pillar: 'Sports', from: 'sports.html'
      })
    };
  }catch{ return null; }
}

async function homeLatestAnime(){
  try{
    const gqlQuery = `query{ Page(page:1, perPage:1){ media(type:ANIME, sort:TRENDING_DESC){ id title{ romaji english } averageScore seasonYear description(asHtml:false) siteUrl coverImage{ large } } } }`;
    const res = await fetch('https://graphql.anilist.co', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query: gqlQuery })
    });
    if(!res.ok) return null;
    const { data } = await res.json();
    const a = data?.Page?.media?.[0];
    if(!a) return null;
    const title = a.title.english || a.title.romaji || 'Untitled';
    const status = `${a.seasonYear || '—'} · ${a.averageScore ? a.averageScore + '/100' : 'Unrated'}`;
    const body = (a.description || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    return {
      pillar: 'Anime', title, status, imageUrl: a.coverImage?.large || '',
      href: buildDetailLink({ title, body, status, source: 'AniList', url: a.siteUrl, anilistId: a.id, pillar: 'Anime', from: 'anime.html' })
    };
  }catch{ return null; }
}

async function homeLatestPopCulture(){
  try{
    const res = await fetch('/api/tmdb?op=trending');
    if(!res.ok) return null;
    const data = await res.json();
    const item = data.results?.[0];
    if(!item) return null;
    const title = item.title || item.name || 'Untitled';
    const year = (item.release_date || item.first_air_date || '').slice(0, 4) || '—';
    const status = `${item.media_type === 'tv' ? 'TV' : 'Movie'} · ${year}`;
    const imageUrl = item.poster_path ? `https://image.tmdb.org/t/p/w342${item.poster_path}` : '';
    return {
      pillar: 'Pop Culture', title, status, imageUrl,
      href: buildDetailLink({
        title, body: item.overview || '', status, source: 'TMDB',
        url: `https://www.themoviedb.org/${item.media_type}/${item.id}`,
        tmdbId: item.id, mediaType: item.media_type, imageUrl, pillar: 'Pop Culture', from: 'pop-culture.html'
      })
    };
  }catch{ return null; }
}

async function homeLatestFashion(){
  try{
    const res = await fetch('/api/gnews?op=search&q=fashion&max=10');
    if(!res.ok) return null;
    const data = await res.json();
    // A plain "fashion" search also returns sports and business stories that
    // only mention the word, so lead with headlines that are about fashion.
    const onBeat = (data.articles || []).filter(a => FASHION_WORDS.test(a.title || ''));
    const a = newestArticle(onBeat.length ? onBeat : data.articles);
    if(!a) return null;
    return {
      pillar: 'Fashion', title: a.title, status: a.source?.name || 'Wire', publishedAt: a.publishedAt, imageUrl: a.image || '',
      href: buildDetailLink({
        title: a.title, body: a.content || a.description || '', status: a.source?.name || 'Wire',
        source: a.source?.name || 'Wire', url: a.url, publishedAt: a.publishedAt, imageUrl: a.image || '',
        sourceCountry: a.source?.country, pillar: 'Fashion', from: 'fashion.html'
      })
    };
  }catch{ return null; }
}

// Uses the site's own blended chart (Apple Music + Deezer, merged and cached
// server-side by /api/us-top-songs) rather than calling Deezer from the
// browser. Deezer's JSONP endpoint set a third-party cookie on every
// homepage visit, and the chart is already cached at the edge for 30
// minutes. The card and detail link match the Music page's chart rows.
async function homeLatestMusic(){
  try{
    const res = await fetch('/api/us-top-songs');
    if(!res.ok) return null;
    const data = await res.json();
    const t = data?.tracks?.[0];
    if(!t) return null;
    const artist = t.artist || 'Unknown Artist';
    const status = `${artist} · #1 on the US chart`;
    return {
      pillar: 'Music', title: t.title, status, imageUrl: t.artworkUrl || '',
      href: buildDetailLink({
        title: t.title,
        body: `#1 on the NewSociety 100, blending Apple Music and Deezer listening data. By ${artist}.`,
        status, source: t.source, url: t.url, imageUrl: t.artworkUrl || '',
        categories: t.genre, publishedAt: t.releaseDate,
        pillar: 'Music', from: 'music.html'
      })
    };
  }catch{ return null; }
}

async function fetchLiveHeadlines(max){
  // Real-time NPR/BBC headlines (/api/headlines) first; GNews (12-hour delay
  // on its free plan) when the feeds fail or come back empty.
  try{
    const r = await fetch(`/api/headlines?max=${max}`);
    if(r.ok){
      const d = await r.json();
      if(d.articles && d.articles.length) return d;
    }
  }catch{}
  return null;
}

async function homeLatestNews(){
  try{
    let data = await fetchLiveHeadlines(10);
    if(!data){
      const res = await fetch('/api/gnews?op=headlines&category=general&max=10');
      if(!res.ok) return null;
      data = await res.json();
    }
    const a = newestArticle(data.articles);
    if(!a) return null;
    return {
      pillar: 'Current Events', title: a.title, status: a.source?.name || 'Wire', publishedAt: a.publishedAt, imageUrl: a.image || '',
      href: buildDetailLink({
        title: a.title, body: a.content || a.description || '', status: a.source?.name || 'Wire',
        source: a.source?.name || 'Wire', url: a.url, publishedAt: a.publishedAt, imageUrl: a.image || '',
        sourceCountry: a.source?.country, pillar: 'Current Events', from: 'current-events.html'
      })
    };
  }catch{ return null; }
}

// The strip keeps itself current while the page is open: it refetches every
// few minutes (every minute while a game is live), and again when the
// reader comes back to the tab. Our own /api answers are cached at the edge,
// so refreshing costs almost no function calls. Cards that changed since the
// last pass get a brief "New" tag; the head says when it last updated.
const HOME_REFRESH_MS = 5 * 60 * 1000;
const HOME_LIVE_GAME_MS = 60 * 1000;
let homeLastLoad = 0;
let homeLastTitles = null;
let homeTimer = null;
let homeLoading = false;

const FASHION_WORDS = /fashion|runway|couture|designer|collection|gown|dress|outfit|look|style|wore|wears|model|beauty|vogue|met gala|chanel|dior|gucci|prada|vuitton|balenciaga|versace|hermès|hermes|sneaker/i;

function newestArticle(articles){
  const list = (articles || []).filter(a => a && a.title);
  return list.sort((a, b) => (Date.parse(b.publishedAt) || 0) - (Date.parse(a.publishedAt) || 0))[0];
}

function homeAgo(time){
  const mins = Math.max(0, Math.round((Date.now() - new Date(time).getTime()) / 60000));
  if(!isFinite(mins)) return '';
  if(mins < 1) return 'just now';
  if(mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  return hours < 24 ? `${hours}h ago` : `${Math.round(hours / 24)}d ago`;
}

function homeStatusText(item){
  // Ages show only while a story is fresh (under 6 hours); older wire copy
  // just shows its source.
  const fresh = item.publishedAt && Date.now() - new Date(item.publishedAt).getTime() < 6 * 3600 * 1000;
  const age = fresh ? homeAgo(item.publishedAt) : '';
  return `${item.pillar} · ${item.status}${age ? ' · ' + age : ''}`;
}

function showHomeUpdated(){
  const el = document.getElementById('liveNowUpdated');
  if(!el || !homeLastLoad) return;
  el.textContent = `Updated ${homeAgo(homeLastLoad)}`;
  el.dateTime = new Date(homeLastLoad).toISOString();
}

async function loadHomepageLive(){
  const grid = document.getElementById('liveNowGrid');
  const section = document.getElementById('liveNowSection');
  if(!grid || homeLoading) return;
  homeLoading = true;

  const fetchers = [homeLatestSports, homeLatestAnime, homeLatestPopCulture, homeLatestFashion, homeLatestMusic, homeLatestNews];
  const results = (await Promise.all(fetchers.map(fn => fn()))).filter(Boolean);
  homeLoading = false;

  if(!results.length){
    // A failed refresh keeps the cards already showing; only the first
    // load hides the section.
    if(!homeLastTitles){
      grid.innerHTML = '';
      if(section) section.style.display = 'none';
    }
    scheduleHomeRefresh(false);
    return;
  }
  if(section) section.style.display = '';

  // Followed pillars (site.js) lead the strip; otherwise the usual order.
  const followed = (typeof getFollowedPillars === 'function' ? getFollowedPillars() : [])
    .map(page => ({ 'sports.html': 'Sports', 'anime.html': 'Anime', 'pop-culture.html': 'Pop Culture',
      'fashion.html': 'Fashion', 'music.html': 'Music', 'current-events.html': 'Current Events' })[page]);
  const rank = item => { const i = followed.indexOf(item.pillar); return i === -1 ? followed.length : i; };
  results.sort((a, b) => rank(a) - rank(b));

  const before = homeLastTitles;
  homeLastTitles = Object.fromEntries(results.map(r => [r.pillar, r.title]));

  // Don't rebuild under a reader who is using a card (focus or a Save tap).
  if(before && grid.contains(document.activeElement)){
    homeLastLoad = Date.now();
    showHomeUpdated();
    scheduleHomeRefresh(results.some(r => r.live));
    return;
  }

  grid.innerHTML = '';
  results.forEach(item => {
    const card = document.createElement('a');
    card.className = 'drop-card';
    card.href = item.href;

    const status = document.createElement('span');
    status.className = 'drop-status mono';
    status.textContent = homeStatusText(item);
    if(item.publishedAt && homeStatusText(item) !== `${item.pillar} · ${item.status}`) status.dataset.published = item.publishedAt;

    const h4 = document.createElement('h3');
    h4.textContent = item.title;

    if(before && before[item.pillar] !== item.title){
      const tag = document.createElement('span');
      tag.className = 'live-new-tag mono';
      tag.textContent = 'New';
      status.prepend(tag);
      card.classList.add('is-new');
    }

    card.append(status, h4);
    attachCardImage(card, item.imageUrl);
    attachSaveButton(card, { href: card.href, title: item.title, pillar: item.pillar, status: item.status, imageUrl: item.imageUrl || '' });
    grid.appendChild(card);
  });

  homeLastLoad = Date.now();
  showHomeUpdated();
  scheduleHomeRefresh(results.some(r => r.live));
}

function scheduleHomeRefresh(gameLive){
  clearTimeout(homeTimer);
  homeTimer = setTimeout(() => {
    if(document.visibilityState === 'visible') loadHomepageLive();
    else scheduleHomeRefresh(gameLive);
  }, gameLive ? HOME_LIVE_GAME_MS : HOME_REFRESH_MS);
}

// Back on the tab after a while: refresh now rather than wait for the timer.
document.addEventListener('visibilitychange', () => {
  if(document.visibilityState === 'visible' && homeLastLoad && Date.now() - homeLastLoad > HOME_LIVE_GAME_MS){
    loadHomepageLive();
  }
});

// Keep the "Updated" line and the article ages honest between refreshes.
setInterval(() => {
  if(document.visibilityState !== 'visible') return;
  showHomeUpdated();
  document.querySelectorAll('#liveNowGrid .drop-status[data-published]').forEach(el => {
    el.lastChild.textContent = el.lastChild.textContent.replace(/ · [^·]*$/, ' · ' + homeAgo(el.dataset.published));
  });
}, 30 * 1000);

loadHomepageLive();
