'use strict';

const icons = {
  sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  moon:'<path d="M20.9 14A9.1 9.1 0 0 1 10 3.1 9 9 0 1 0 20.9 14Z"/>',
  home:'<path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  search:'<circle cx="10.7" cy="10.7" r="7.4"/><path d="m16.5 16.5 4.5 4.5"/>',
  heart:'<path d="M20.9 5.6a5.5 5.5 0 0 0-8-.3L12 6.2l-.9-.9a5.5 5.5 0 0 0-8 .3c-2.4 2.6-1.8 6 .5 8.4 1.9 2.1 5.1 4.8 8.4 7.2 3.3-2.4 6.5-5.1 8.4-7.2 2.3-2.4 2.9-5.8.5-8.4Z"/>',
  history:'<path d="M3 5v5h5"/><path d="M3.7 9a9 9 0 1 1 1 8"/><path d="M12 7v5l3.5 2"/>',
  plus:'<path d="M12 4v16M4 12h16"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  prev:'<path d="m15 6-6 6 6 6"/>',
  next:'<path d="m9 6 6 6-6 6"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  play:'<path fill="currentColor" stroke="none" d="M6 4.25c0-1.15 1.22-1.9 2.22-1.32l12.1 7.75a1.55 1.55 0 0 1 0 2.64l-12.1 7.75C7.22 21.65 6 20.9 6 19.75Z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  bolt:'<path d="M14 1 3.7 13.5h7L9 23l11.3-13.5h-8Z" fill="currentColor" stroke-width="1.4"/>',
  star:'<path fill="currentColor" stroke="none" d="m12 2.2 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.1 6.1 20.2l1.2-6.5L2.5 9.1l6.6-.9Z"/>',
  flame:'<path d="M12 1c2.7 4.5-.4 6.8 3.4 8.4 1-.6 1.6-2 1.4-3 3 2.4 4 5.9 3.5 9A8.4 8.4 0 0 1 3.7 15C3 10.5 6.3 8 7.4 6.9 7 9.1 8.1 10 8.9 10.3 11.5 8.1 8 5 12 1Z" fill="currentColor" stroke="none"/><path d="M12.9 12c0 2.3-3 3.5-3.7 5.5-1 2.4 1 4.5 3 4.5 2.1 0 4.1-1.6 3.2-4.6-.4-1.4-1.8-2.9-2.5-5.4Z" fill="var(--ember,#ffc054)" stroke="none"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  wheel:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="2"/><path d="M3 10c3 0 7-.5 7 2m11-2c-3 0-7-.5-7 2m-4 0c0 3 0 6 1 9m3-9c0 3 0 6-1 9"/>',
  car:'<path d="m5 10 2-5h10l2 5m-16 0h18m-17 0-1 3v6h3v-2h12v2h3v-6l-1-3M6.5 13.5H8m8 0h1.5"/>',
  ball:'<circle cx="12" cy="12" r="9.5"/><path d="m3.5 16 17-8M7.5 4l9 16M2.5 10a9 9 0 0 0 11-7m-3 18a9 9 0 0 1 11-7"/>',
  swords:'<path d="M3 3l4 1 12 12-3 3L4 7zm18 18-3-3m-4 2 6-6m-11 1-4 4m-1-5 6 6m2-11 5-5 4-1-1 4-5 5M3 21l3-3"/>',
  relax:'<circle cx="12" cy="12" r="9.5"/><path d="M8 14a4.5 4.5 0 0 0 8 0M9 9.5v.4m6-.4v.4"/>',
  group:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3 3 0 0 1 0 6m2 3a4.5 4.5 0 0 1 4 5v1"/>',
  sort:'<path d="M3 5h13M3 10h9M3 15h5m10-5v11m-3-3 3 3 3-3"/>',
  shuffle:'<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4m0-11-6.8 4"/>'
};
const icon = (name,size=20) => `<svg aria-hidden="true" class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[name]||''}</svg>`;

const $ = id => document.getElementById(id);
const popup = $('popup');
const submission = $('submission');
const suggestions = $('suggestions');
const highlights = $('highlights');
const searchInput = $('search');
const general = {Semua:'grid', Viral:'flame', Balapan:'car', Olahraga:'ball', Aksi:'swords', Simulasi:'wheel', Santai:'relax', Mabar:'group'};
const home = 'https://klikdanmain.online/';
const formURL = 'https://github.com/redhomarizky/redhomarizky.github.io/issues/new';
const escapeText = value => String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

let kids = location.hash === '#anak', catalog = [];
let games = [], featured = [], library = new Map();
let section = 'home', genre = 'Semua', slide = 0;
let toastTimer;
let favorites = readList('favorites'), recent = readList('recent');

function readList(key){
  try {
    const ids = JSON.parse(localStorage.getItem('kdm.'+key));
    if (Array.isArray(ids)) return [...new Set(ids.filter(id => typeof id === 'string'))];
  } catch {}
  return [];
}
function save(key,value){
  try { localStorage.setItem('kdm.'+key,value); } catch {}
}
function message(text) {
  $('toast').textContent = text;
  $('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{$('toast').hidden = true}, 2200);
}
const themeKey = () => kids ? 'theme.child' : 'theme';
function currentTheme(){
  let value;
  try { value = localStorage.getItem('kdm.'+themeKey()); } catch {}
  return ['dark','light'].includes(value) ? value : (kids ? 'light' : 'dark');
}
function renderTheme(theme) {
  const dark = theme === 'dark';
  document.documentElement.dataset.theme = theme;
  const label = dark ? 'Pakai tema terang' : 'Pakai tema gelap';
  $('theme').innerHTML = icon(dark ? 'sun' : 'moon', 21);
  $('theme').title = label;
  $('theme').setAttribute('aria-label', label);
  document.querySelector('[name="theme-color"]').content = kids ? (dark ? '#191a49' : '#dcf4ff') : (dark ? '#0d0f19' : '#f4f6fb');
  const banner = highlights.querySelector('.ayogerak img');
  if (banner) banner.src = gerakArt();
}
$('theme').addEventListener('click',()=>{
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  renderTheme(theme);
  save(themeKey(), theme);
});
window.addEventListener('storage',event=>{
  if (event.key === 'kdm.'+themeKey()) renderTheme(currentTheme());
  if (event.key === 'kdm.favorites' || event.key === 'kdm.recent'){
    favorites = readList('favorites');
    recent = readList('recent');
    renderGrid();
  }
});

// Root paths belong to the public portal, even when this copy runs from a local file.
function webURL(raw) {
  if (typeof raw !== 'string' || /[\\\r\n]/.test(raw) || !/^(https?:\/\/|\/(?!\/))/i.test(raw)) return '';
  try {
    const url = new URL(raw, home);
    return url.username || url.password ? '' : url.href;
  } catch { return ''; }
}
function parseCatalog(list){
  if (!Array.isArray(list)) return [];
  const ids = new Set();
  return list.flatMap(g=>{
    const url = webURL(g?.url);
    if (!url || !g.title || !/^[a-z0-9_-]+$/i.test(g.id||'') || ids.has(g.id)) return [];
    ids.add(g.id);
    const image = typeof g.image==='string' && /^(?:\.\/)?assets\/[a-z0-9_./-]+$/i.test(g.image) && !g.image.includes('..') ? g.image : webURL(g.image);
    const routes = Array.isArray(g.routes) ? g.routes.filter(r=>r?.city && webURL(r.url) && new URL(webURL(r.url)).origin===new URL(url).origin) : [];
    const name = g.displayTitle || g.title;
    const type = g.category || 'Komunitas';
    const tag = g.tag || 'Game web';
    const keywords = [g.viral===true?'viral':'', name, g.title, type, tag, g.badge, g.keywords, g.developer, g.multiplayer?'mabar multiplayer':'', ...routes.map(r=>r.city+' '+r.road)].join(' ').toLocaleLowerCase('id');
    return [{id:g.id, kids:g.audience==='anak', viral:g.viral===true, name, url, type, tag, keywords, image, routes, group:!!g.multiplayer, developer:g.developer||'', desc:g.description||'Game pilihan komunitas KlikdanMain.'}];
  });
}
async function loadGames(){
  // games.json is authoritative on GitHub Pages. Local launch and offline fallback use the bundled snapshot.
  let list = [];
  if (location.protocol !== 'file:' && !document.documentElement.hasAttribute('data-bundled')){
    try {
      const response = await fetch('./games.json', {cache:'no-cache', signal:AbortSignal.timeout(4000)});
      if (response.ok) list = parseCatalog(await response.json());
    } catch {}
  }
  if (!list.length) list = parseCatalog(JSON.parse($('local-catalog').textContent));
  catalog = list;
  setAudience();
}
function setAudience(){
  kids = location.hash === '#anak';
  document.body.classList.toggle('kids', kids);
  renderTheme(currentTheme());
  if (suggestions.open) suggestions.close();
  document.title = kids ? 'Game Anak — KlikdanMain' : 'KlikdanMain — Main game langsung di browser';
  $('audience').innerHTML = kids ? icon('grid',18)+'Game Umum' : icon('relax',19)+'Game Anak';
  searchInput.placeholder = kids ? 'Cari game anak...' : 'Cari game...';
  searchInput.setAttribute('aria-label', kids ? 'Cari game anak' : 'Cari game');
  games = catalog.filter(g => g.kids === kids);
  const categories = kids ? {Semua:'grid', Belajar:'bolt', Gerak:'relax', Simulasi:'wheel', 'Dua Pemain':'group'} : {...general};
  slide = 0;
  if (popup.open) popup.close();
  if (submission.open) submission.close();
  $('toast').hidden = true;
  library = new Map(games.map(game => [game.id, game]));
  featured = (kids ? ['ayogerak','meong','wortel'] : ['nyelip','muterin','tarkam']).map(id => library.get(id)).filter(Boolean);
  if (games.some(g => g.type === 'Komunitas')) categories.Komunitas = 'group';
  document.querySelector('.filters').innerHTML = Object.entries(categories).map(([name,symbol])=>
    `<button data-category="${name}">${icon(symbol,18)}${name}</button>`).join('');
  highlights.replaceChildren();
  renderHero();
  openPage('home');
}
$('audience').addEventListener('click', ()=>{ location.hash = kids ? 'umum' : 'anak'; });
window.addEventListener('hashchange', ()=>{
  if ((location.hash === '#anak') !== kids && location.hash !== '#katalog') setAudience();
});
document.querySelector('.skip').addEventListener('click', e=>{
  e.preventDefault(); $('katalog').focus(); $('katalog').scrollIntoView();
});

const iconButton = (name,label,attrs='',cl='i-btn',size=20) =>
  `<button class="${cl}" aria-label="${escapeText(label)}" title="${escapeText(label)}" ${attrs}>${icon(name,size)}</button>`;
const heart = (game,cl='') => iconButton('heart','Favorit','data-like="'+game.id+'"','i-btn heart '+cl,cl==='hero-love'?23:19);
const closeButton = iconButton('close','Tutup','data-close','i-btn close',22);
const artPath = path => window.kdmArt?.[path] || path;
const gerakArt = () => artPath(document.documentElement.dataset.theme === 'dark' ? './assets/gerak-malam.webp' : './assets/gerak-siang.webp');
function art(game,wide=false){
  if (wide && game.id === 'ayogerak') return `<img src="${gerakArt()}" alt="" fetchpriority="high" draggable="false">`;
  const file = wide && game.id === 'nyelip' ? './assets/sampul-nyelip.webp' : game.image;
  return `<img src="${escapeText(artPath(file || './assets/logo/ikon.svg'))}" alt="" referrerpolicy="no-referrer" draggable="false" ${wide ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
}
function syncHearts(){
  document.querySelectorAll('[data-like]').forEach(button=>{
    const game = library.get(button.dataset.like);
    if (!game) return;
    const liked = favorites.includes(game.id);
    button.setAttribute('aria-pressed', liked);
    button.title = (liked ? 'Hapus dari favorit, ' : 'Simpan ke favorit, ') + game.name;
    button.setAttribute('aria-label', button.title);
  });
}
function toggleHeart(id) {
  const removing = favorites.includes(id);
  favorites = removing ? favorites.filter(key => key !== id) : [id, ...favorites];
  save('favorites', JSON.stringify(favorites));
  if (section === 'heart' && removing) renderGrid();
  else syncHearts();
  if (!popup.open) message(library.get(id).name + (removing ? ' dihapus dari favorit' : ' disimpan ke favorit'));
}
function shareWhatsApp(id){
  const g = library.get(id);
  if (!g) return;
  const link = home + (g.kids ? '#anak' : '');
  const text = `Main ${g.name} langsung di browser lewat KlikdanMain! ${g.desc} ${link}`;
  window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
}
function pickRandomGame(){
  if (!games.length) return;
  const pick = games[Math.floor(Math.random() * games.length)];
  message('Pilihan acak: ' + pick.name);
  openDetails(pick.id);
}
function iconBadge(){ return '<span class="badge kid-badge">'+icon('relax',18)+'Game Anak</span>'; }
function renderHero(){
  if (!featured.length){ highlights.hidden = true; return; }
  const game = featured[slide];
  const title = {ayogerak:'Ayo <em>Gerak!</em>', meong:'Warung <em>Meong</em>', wortel:'Coding for <em>Carrots</em>', nyelip:'Nyelip<em>!</em>', muterin:'Muterin <em>Jakarta</em>', tarkam:'Tar<em>kam</em>'}[game.id] || escapeText(game.name);
  const badge = kids ? iconBadge() : !game.viral ? `<span class="badge pick">${icon('bolt',17)}Game Pilihan</span>` : `<span class="badge">${icon('flame',18)}Lagi Viral</span>`;
  highlights.innerHTML = `<div class="feature ${game.id}">
    <div class="hero-image">${art(game,true)}</div>
    <div class="copy" aria-live="polite">
      <div class="hero-badges">
        ${badge}
        ${game.routes.length ? `<span class="badge route-pill">${game.routes.length} Rute Kota</span>` : ''}
      </div>
      <h2>${title}</h2>
      <p>${escapeText(kids && game.id==='ayogerak' ? 'Angkat tangan, goyangkan kaki, dan ikuti gerakan BillBot!' : game.desc)}</p>
      <div class="actions">
        <button data-game="${game.id}" class="play">${icon('play',21)}${kids ? 'Yuk, Main!' : 'Main Sekarang'}</button>
        ${heart(game,'hero-love')}
        ${iconButton('share','Bagikan ke WhatsApp','data-wa="'+game.id+'"','i-btn share-btn',20)}
      </div>
    </div>
    ${featured.length>1 ? `<div class="pager">${featured.map((g,i)=>`<button aria-label="Tampilkan ${escapeText(g.name)}" data-slide="${i}" aria-current="${slide===i}"></button>`).join('')}</div>
    <div class="arrows">${iconButton('prev','Game sebelumnya','data-dir="-1"','i-btn',23)}${iconButton('next','Game berikutnya','data-dir="1"','i-btn',23)}</div>` : ''}
  </div>`;
  syncHearts();
}
function changeSlide(next) {
  if (!featured.length) return;
  const from = document.activeElement.dataset;
  const selector = from.dir ? `[data-dir="${from.dir}"]` : from.slide!=null ? `[data-slide="${from.slide}"]` : '';
  slide = (next + featured.length) % featured.length;
  renderHero();
  if (selector) highlights.querySelector(selector)?.focus({preventScroll:true});
}
let startTouch;
highlights.addEventListener('touchstart', event=>{ startTouch = event.touches[0]; }, {passive:true});
highlights.addEventListener('touchend', event=>{
  if (!startTouch) return;
  const dx = event.changedTouches[0].clientX - startTouch.clientX;
  const dy = event.changedTouches[0].clientY - startTouch.clientY;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)*1.6) changeSlide(slide + (dx<0 ? 1 : -1));
  startTouch = null;
}, {passive:true});

function tile(game) {
  const badges = [];
  if (game.routes.length) badges.push(`<span class="c-tag">${game.routes.length} Rute</span>`);
  if (game.group) badges.push(`<span class="c-tag">${kids ? '2 Pemain' : 'Mabar'}</span>`);
  return `<article class="card">
    <button class="tile" data-game="${game.id}" aria-label="Buka ${escapeText(game.name)}">
      <span class="cover">${art(game)}${badges.length ? `<span class="card-badges">${badges.join('')}</span>` : ''}</span>
      <span class="caption"><span class="text">
        <strong>${escapeText(game.name)}</strong>
        <span class="meta">${escapeText(game.type)}<i></i><span class="tag">${escapeText(game.tag)}</span></span>
      </span><span class="go">${icon('play',17)}</span></span>
    </button>${heart(game)}
  </article>`;
}
function renderGrid(){
  const query = searchInput.value.trim().toLocaleLowerCase('id');
  const homeView = section === 'home' && !query;
  highlights.hidden = !homeView || !featured.length;
  document.querySelectorAll('[data-page]').forEach(el => el.setAttribute('aria-current', el.dataset.page === section ? 'page' : 'false'));
  document.querySelectorAll('[data-category]').forEach(el => el.setAttribute('aria-pressed', el.dataset.category === genre));

  // Ringkasan Terakhir Dimainkan di beranda (hanya muncul jika ada riwayat di katalog aktif)
  const activeRecent = recent.map(id => library.get(id)).filter(Boolean);
  const showRecentStrip = homeView && genre === 'Semua' && activeRecent.length > 0;
  $('recent-strip').hidden = !showRecentStrip;
  if (showRecentStrip) $('recent-cards').innerHTML = activeRecent.slice(0, 6).map(tile).join('');

  const label = query ? 'Hasil Pencarian' : section==='heart' ? 'Game Favorit' : section==='history' ? 'Terakhir Dimainkan' : kids ? 'Pilih Permainan' : 'Jelajahi Game';
  $('list-heading').innerHTML = icon(query ? 'search' : section==='home' ? (kids ? 'star' : 'bolt') : section, 28) + label;
  $('clear').hidden = !searchInput.value;
  document.querySelector('kbd').hidden = !!searchInput.value;
  document.querySelector('.sort').hidden = section === 'history';

  let pool = section === 'home' ? games.slice() : (section==='heart' ? favorites : recent).map(id => library.get(id)).filter(Boolean);
  // Keep the first card row distinct from the opening banner.
  if (homeView && genre === 'Semua' && ['nyelip','ayogerak'].includes(pool[0]?.id)){
    const lead = pool.shift();
    pool.splice(4, 0, lead);
  }
  const words = query.split(/\s+/);
  pool = pool.filter(g => (genre==='Semua' || (genre==='Viral' ? g.viral : ['Mabar','Dua Pemain'].includes(genre) ? g.group : g.type===genre)) && words.every(w => g.keywords.includes(w)));
  const order = $('order').value;
  if (section !== 'history' && order !== 'pilihan') pool.sort((a,b) => a.name.localeCompare(b.name,'id') * (order==='az' ? 1 : -1));
  $('results').textContent = pool.length + ' game dalam daftar';
  const noLikes = section==='heart' && !favorites.some(id => library.has(id));
  const noRecent = section==='history' && !recent.some(id => library.has(id));
  $('games').innerHTML = pool.length ? pool.map(tile).join('') : `<div class="empty">
    ${icon(noLikes ? 'heart' : noRecent ? 'history' : 'search', 36)}
    <h3>${noLikes ? 'Belum ada game favorit' : noRecent ? 'Belum ada riwayat' : 'Game tidak ditemukan'}</h3>
    <p>${noLikes ? 'Ketuk ikon hati untuk menyimpan game di browser ini.' : noRecent ? 'Game yang kamu buka akan muncul di sini.' : 'Coba kata kunci atau kategori lain.'}</p>
    <button class="play" data-page="home">Jelajahi Game</button>
  </div>`;
  syncHearts();
}
function openPage(page){
  section = page;
  searchInput.value = '';
  genre = 'Semua';
  $('order').value = 'pilihan';
  document.querySelector('.filters').scrollLeft = 0;
  if (page === 'home' && slide !== 0) changeSlide(0);
  renderGrid();
  window.scrollTo(0,0);
}
function onSearch(){
  if (searchInput.value.trim()){
    section = 'home';
    genre = 'Semua';
    document.querySelector('.filters').scrollLeft = 0;
  }
  renderGrid();
}
function openDetails(id){
  const game = library.get(id);
  if (!game) return;
  const host = new URL(game.url).hostname;
  const similar = games.filter(g => g.id !== game.id && (g.type === game.type || (game.group && g.group))).slice(0, 3);
  popup.className = 'detail';
  popup.innerHTML = `<div class="detail-art">${art(game)}</div>${closeButton}
    <div class="inside">
      <span class="meta">${escapeText(game.type)}<i></i>${escapeText(game.tag)}${game.developer ? `<i></i>${escapeText(game.developer)}` : ''}</span>
      <h2 id="popup-title">${escapeText(game.name)}</h2>
      <p>${escapeText(game.desc)}</p>
      ${game.routes.length ? `<fieldset><legend>${icon('pin',17)}Pilih rute</legend>
        <div class="routes">${game.routes.map((r,i)=>`<label>
          <input type="radio" name="route" value="${i}" ${i===0?'checked':''}>
          <span><b>${escapeText(r.city)}</b><small>${escapeText(r.road)}</small></span></label>`).join('')}</div>
      </fieldset>` : ''}
      <div class="actions">
        <a class="play" data-launch="${id}" target="_blank" rel="noopener noreferrer">${icon('play',21)}<span></span></a>
        ${heart(game,'hero-love')}
        ${iconButton('share','Bagikan ke WhatsApp','data-wa="'+game.id+'"','i-btn wa-share',20)}
      </div>
      <small id="with-parent" hidden>Ajak orang tua mendampingi saat membuka game di situs lain.</small>
      <small class="domain">Buka <b>${escapeText(host)}</b> di tab baru</small>
      ${similar.length ? `<div class="similar"><h3>Rekomendasi Serupa</h3>
        <div class="sim-grid">${similar.map(s=>`<button class="sim-item" data-game="${s.id}">${art(s)}<span>${escapeText(s.name)}</span></button>`).join('')}</div>
      </div>` : ''}
    </div>`;
  $('with-parent').hidden = !kids || host === 'klikdanmain.online';
  selectRoute(0);
  syncHearts();
  if (!popup.open) popup.showModal();
  popup.scrollTop = 0;
}
function selectRoute(i){
  const button = popup.querySelector('[data-launch]');
  const game = library.get(button.dataset.launch);
  const route = game.routes[i];
  button.href = route ? webURL(route.url) : game.url;
  button.querySelector('span').textContent = route ? 'Main di '+route.city : (kids ? 'Yuk, Main!' : 'Main Sekarang');
}
// Count only the final play links, across both catalogs in this tab.
let launches = 0;
try { launches = Number(sessionStorage.getItem('kdm.launches')) || 0; } catch {}
function recordLaunch(){
  if (launches >= 2) return;
  launches++;
  try { sessionStorage.setItem('kdm.launches', String(launches)); } catch {}
  if (launches !== 2) return;
  const picks = ['ayogerak','ayokonser'].map(id => catalog.find(g => g.id === id)).filter(Boolean);
  if (!picks.length) return;
  suggestions.innerHTML = `${closeButton}
    <h2 id="suggestion-heading">Mau coba yang mana?</h2>
    <div class="picks">${picks.map(game=>`
      <a href="${escapeText(game.url)}" data-launch="${game.id}" target="_blank" rel="noopener noreferrer">
        ${art(game)}
        <span>${game.kids ? 'Game Anak · Gerak' : 'Game Umum · Musik'}</span>
        <strong>${escapeText(game.name)}</strong>
        <span class="play">${icon('play',17)}Main</span>
      </a>`).join('')}
    </div>
    <p>${kids ? 'Ajak orang tua saat membuka Game Umum atau memakai kamera. ' : ''}Mode pelacakan gerak BillBot perlu izin kamera.</p>
    <button class="later" data-close>Nanti saja</button>`;
  setTimeout(()=>{ if (!document.querySelector('dialog[open]')) suggestions.showModal(); }, 0);
}
function about(){
  popup.className = 'about';
  popup.innerHTML = `${closeButton}<div class="inside">
    <div class="logo">${document.querySelector('.head .logo').innerHTML}</div>
    <h2 id="popup-title">Tentang KlikdanMain</h2>
    <p>Temukan game web pilihan dari Indonesia dan negara lain. Pilih game untuk melihat cara bermain, lalu buka halaman pengembang di tab baru.</p>
    <p>Sampul adalah ilustrasi pilihan KlikdanMain. Urutan rekomendasi dan sorotan disusun berdasarkan kurasi pengelola.</p>
    <p>Game Anak adalah katalog terpisah tanpa penguncian orang tua. Dampingi anak saat membuka situs lain atau memberi izin kamera.</p>
    <p>Tema, favorit, dan riwayat hanya disimpan di browser ini.</p>
  </div>`;
  if (!popup.open) popup.showModal();
}
popup.addEventListener('change', e=>{ if (e.target.name === 'route') selectRoute(Number(e.target.value)); });
document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click', e=>{
  if (e.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom) dialog.close();
}));

// Preserve the three labels consumed by .github/workflows/approve-game.yml.
// Only an explicit submission on github.com can create a public issue.
const form = $('propose');
const draft = $('draft');
function editDraft(){
  form.hidden = false;
  draft.hidden = true;
  $('form-error').hidden = true;
  form.elements.judul.focus();
}
function reviewGame(event) {
  event.preventDefault();
  const title = form.elements.judul.value.trim();
  const raw = form.elements.url.value.trim();
  const image = webURL(form.elements.image.value.trim());
  const url = webURL(raw);
  function error(text,field){
    $('form-error').textContent = text;
    $('form-error').hidden = false;
    form.elements[field].focus();
  }
  if (!title) return error('Masukkan judul game.','judul');
  if (!url || !url.startsWith('https:')) return error('Gunakan tautan https:// atau alamat seperti /namagame/.','url');
  if (!image.startsWith('https:')) return error('Gunakan tautan gambar publik dengan https://.','image');
  const clean = href => href.replace(/\/$/,'');
  if (catalog.some(g => [g.url, ...g.routes.map(r=>r.url)].some(link => clean(link)===clean(url)))) return error('Game ini sudah ada di katalog.','url');
  draft.querySelector('h3').textContent = title;
  draft.querySelector('.address').textContent = url;
  const preview = draft.querySelector('img');
  preview.classList.remove('failed');
  preview.src = image;
  const issue = new URL(formURL);
  issue.searchParams.set('title', '[PENGAJUAN GAME] ' + title);
  issue.searchParams.set('body', `Judul: ${title}\nLink: ${raw.startsWith('/') ? raw : url}\nGambar: ${image}`);
  $('github').href = issue.href;
  form.hidden = true;
  draft.hidden = false;
  $('github').focus();
}
form.addEventListener('submit', reviewGame);
document.addEventListener('error', e=>{
  if (!(e.target instanceof HTMLImageElement) || e.target.classList.contains('failed')) return;
  if (e.target.closest('#draft')){
    editDraft();
    $('form-error').textContent = 'Gambar tidak bisa dimuat. Periksa tautan gambar atau izin aksesnya.';
    $('form-error').hidden = false;
    return;
  }
  e.target.classList.add('failed');
  e.target.src = artPath('./assets/logo/ikon.svg');
}, true);

$('random').addEventListener('click', pickRandomGame);
$('mob-random').addEventListener('click', pickRandomGame);
$('mob-search').addEventListener('click', ()=>{ window.scrollTo({top:0, behavior:'smooth'}); searchInput.focus(); });

document.addEventListener('click', event=>{
  const el = event.target.closest('button,a');
  if (!el) return;
  const d = el.dataset;
  if ('close' in d) return el.closest('dialog').close();
  if ('like' in d) return toggleHeart(d.like);
  if ('wa' in d) return shareWhatsApp(d.wa);
  if ('game' in d) return openDetails(d.game);
  if ('launch' in d){
    recent = [d.launch, ...recent.filter(id => id !== d.launch)].slice(0,50);
    save('recent', JSON.stringify(recent));
    renderGrid();
    el.closest('dialog').close();
    recordLaunch();
    return;
  }
  if ('about' in d) return about();
  if ('add' in d && !kids){
    submission.showModal();
    editDraft();
    submission.scrollTop = 0;
    return;
  }
  if ('edit' in d) return editDraft();
  if ('page' in d) return openPage(d.page);
  if ('dir' in d) return changeSlide(slide + Number(d.dir));
  if ('slide' in d) return changeSlide(Number(d.slide));
  if ('category' in d){
    genre = d.category;
    el.scrollIntoView({block:'nearest', inline:'nearest'});
    renderGrid();
  }
  if (el.id === 'clear'){
    searchInput.value = '';
    onSearch();
    searchInput.focus();
  }
});
document.addEventListener('keydown', e=>{
  if (popup.open || submission.open || suggestions.open) return;
  if (e.key === 'Escape' && document.activeElement === searchInput){
    searchInput.value = '';
    onSearch();
    searchInput.blur();
  }
  if (e.key === '/' && document.activeElement !== searchInput && !e.ctrlKey && !e.metaKey && !e.altKey){
    e.preventDefault();
    searchInput.focus();
  }
  if (highlights.contains(document.activeElement) && ['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();
    changeSlide(slide + (e.key === 'ArrowLeft' ? -1 : 1));
    if (!highlights.contains(document.activeElement)) highlights.querySelector('[data-game]').focus({preventScroll:true});
  }
});

document.querySelectorAll('[data-icon]').forEach(slot=>{
  const name = slot.dataset.icon;
  slot.outerHTML = icon(name, name==='down' ? 16 : 19);
});
renderTheme(currentTheme());
searchInput.addEventListener('input', onSearch);
$('order').addEventListener('change', renderGrid);
loadGames();
