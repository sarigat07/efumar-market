// ===== CONFIG =====
const WHATSAPP_NUMBER = '917600348392';
// The public key is designed to be visible. Database rules protect the data.
const SUPABASE_URL = 'https://ntszxsywyclfijziulrc.supabase.co';
const SUPABASE_KEY = 'sb_publishable_1gqTES7bKhdaZc-Uk8C_gQ_H3wGzDXA';

// Public media (only files the admin chose to publish)
const PUBLIC_BUCKET = 'listing-media';
const PUB_IMG = /^[0-9a-f-]{36}\/(cover|main|[1-5])\.(jpg|png|webp)$/;
const PUB_VID = /^[0-9a-f-]{36}\/video\.(mp4|mov|webm|3gp)$/;
const pubUrl = (p) => (PUB_IMG.test(p || '') || PUB_VID.test(p || ''))
  ? `${SUPABASE_URL}/storage/v1/object/public/${PUBLIC_BUCKET}/${p}`
  : '';

// ===== DEMO DATA (shown only while the database has no listings) =====
// status: 'available' | 'sold'   added: days ago   ts: team strength
const demoNote = 'This is a demo listing used to preview the page layout. Real details will be verified and added by the admin.';
const soldNote = 'This is a demo listing showing how a sold account appears.';

const demoAccounts = [
  { id: 'EFM-D001', title: 'Demo Account Alpha',   division: 'Division 1', ts: 3450, players: 42, coins: '1.2M', gp: '85K',  price: 4500, epic: 18, legendary: 6, bigTime: 4, showTime: 3, paid: 5, featured: true,  status: 'available', added: 9,  tags: ['Konami ID', 'Stacked Squad'],
    highlights: ['Demo: Strong attacking line-up', 'Demo: Good coin balance', 'Demo: Active competitive history'], notes: demoNote },
  { id: 'EFM-D002', title: 'Demo Account Bravo',   division: 'Division 2', ts: 3180, players: 30, coins: '800K', gp: '60K',  price: 3200, epic: 12, legendary: 3, bigTime: 2, showTime: 1, paid: 2, featured: true,  status: 'available', added: 6,  tags: ['Konami ID', 'Epic Players'],
    highlights: ['Demo: Several epic-class players', 'Demo: Balanced midfield', 'Demo: Ready to play'], notes: demoNote },
  { id: 'EFM-D003', title: 'Demo Account Charlie', division: 'Division 1', ts: 3720, players: 55, coins: '2.5M', gp: '120K', price: 8900, epic: 25, legendary: 9, bigTime: 7, showTime: 5, paid: 8, featured: true,  status: 'available', added: 12, tags: ['Konami ID', 'Top Tier'],
    highlights: ['Demo: Deep squad with 55 players', 'Demo: High team strength', 'Demo: Large GP reserve'], notes: demoNote },
  { id: 'EFM-D004', title: 'Demo Account Delta',   division: 'Division 4', ts: 2410, players: 18, coins: '300K', gp: '25K',  price: 1500, epic: 4,  legendary: 0, bigTime: 0, showTime: 0, paid: 1, featured: false, status: 'available', added: 1,  tags: ['Konami ID', 'Starter'],
    highlights: ['Demo: Great starter account', 'Demo: Room to grow', 'Demo: Low entry price'], notes: demoNote },
  { id: 'EFM-D005', title: 'Demo Account Echo',    division: 'Division 3', ts: 2760, players: 26, coins: '550K', gp: '40K',  price: 2400, epic: 7,  legendary: 1, bigTime: 1, showTime: 0, paid: 2, featured: false, status: 'available', added: 2,  tags: ['Konami ID', 'Budget Pick'],
    highlights: ['Demo: Solid value for the price', 'Demo: Mixed rarity squad', 'Demo: Fresh listing'], notes: demoNote },
  { id: 'EFM-D006', title: 'Demo Account Foxtrot', division: 'Division 2', ts: 3010, players: 38, coins: '1.0M', gp: '70K',  price: 3900, epic: 10, legendary: 2, bigTime: 2, showTime: 1, paid: 3, featured: false, status: 'available', added: 3,  tags: ['Konami ID', 'Balanced Squad'],
    highlights: ['Demo: Balanced across all positions', 'Demo: Healthy coin reserve', 'Demo: Mid-range pick'], notes: demoNote },
  { id: 'EFM-D007', title: 'Demo Account Golf',    division: 'Division 3', ts: 2890, players: 33, coins: '650K', gp: '48K',  price: 2800, epic: 8,  legendary: 2, bigTime: 1, showTime: 1, paid: 2, featured: false, status: 'available', added: 4,  tags: ['Konami ID', 'Good Value'],
    highlights: ['Demo: Good value squad', 'Demo: Steady progress history', 'Demo: Ready to play'], notes: demoNote },
  { id: 'EFM-D008', title: 'Demo Account Hotel',   division: 'Division 2', ts: 3090, players: 40, coins: '900K', gp: '65K',  price: 3600, epic: 11, legendary: 2, bigTime: 2, showTime: 1, paid: 2, featured: false, status: 'sold',      added: 20, tags: ['Konami ID'],
    highlights: ['Demo: Sold example listing'], notes: soldNote },
  { id: 'EFM-D009', title: 'Demo Account India',   division: 'Division 4', ts: 2600, players: 22, coins: '420K', gp: '35K',  price: 2000, epic: 6,  legendary: 1, bigTime: 0, showTime: 0, paid: 1, featured: false, status: 'sold',      added: 25, tags: ['Konami ID'],
    highlights: ['Demo: Sold example listing'], notes: soldNote }
];

const players = [
  { ovr: 99, pos: 'CF',  name: 'Demo Striker',   tag: 'Showcase', icon: '⚡' },
  { ovr: 97, pos: 'AMF', name: 'Demo Playmaker', tag: 'Showcase', icon: '🎯' },
  { ovr: 96, pos: 'CB',  name: 'Demo Defender',  tag: 'Showcase', icon: '🛡️' },
  { ovr: 95, pos: 'LWF', name: 'Demo Winger',    tag: 'Showcase', icon: '🔥' },
  { ovr: 94, pos: 'GK',  name: 'Demo Keeper',    tag: 'Showcase', icon: '🧤' }
];

// ===== HELPERS =====
const $ = (sel) => document.querySelector(sel);
const rupees = (n) => '₹' + n.toLocaleString('en-IN');
const num = (n) => Number(n || 0).toLocaleString('en-IN');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => t.classList.remove('show'), 3200);
}

function waLink(a) {
  const msg = `Hi ef'umar, I'm interested in ${a.id} (${a.rawTitle || a.title}) listed at ${rupees(a.price)}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// Opens an image in the most compatible way the phone allows
async function loadImageSource(blob) {
  if (window.createImageBitmap) {
    try { return await createImageBitmap(blob); } catch (e) { /* try the next way */ }
  }
  const viaUrl = (url) => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('decode failed'));
    img.src = url;
  });
  const objectUrl = URL.createObjectURL(blob);
  try {
    return await viaUrl(objectUrl);
  } catch (e) {
    /* try reading the file as data instead */
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
  const dataUrl = await new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(fr.result);
    fr.onerror = () => reject(new Error('read failed'));
    fr.readAsDataURL(blob);
  });
  return viaUrl(dataUrl);
}

// Turns any image (PNG, WebP, JPG) into a smaller JPEG
async function toJpegBlob(blob, maxW = 1600) {
  const src = await loadImageSource(blob);
  const w = src.width || src.naturalWidth || 0;
  const h = src.height || src.naturalHeight || 0;
  if (!w || !h) throw new Error('empty image');
  const scale = Math.min(1, maxW / w);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(w * scale));
  canvas.height = Math.max(1, Math.round(h * scale));
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(src, 0, 0, canvas.width, canvas.height);
  if (src.close) src.close();
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('convert failed'))), 'image/jpeg', 0.85);
  });
}

// Gets a cover image ready: a smaller JPG if that works quickly, otherwise the original file
async function coverBlob(file) {
  try {
    await file.slice(0, 16).arrayBuffer();
  } catch (e) {
    const err = new Error('Main screenshot could not be read');
    err.reason = (e && e.name) || 'unreadable';
    throw err;
  }
  try {
    const jpeg = await Promise.race([
      toJpegBlob(file, 1600),
      new Promise((_, reject) => setTimeout(() => reject(new Error('convert timeout')), 6000))
    ]);
    return { blob: jpeg, mime: 'image/jpeg' };
  } catch (e) {
    console.warn('Photo conversion skipped, using the original file.', e);
    return { blob: file, mime: file.type || 'image/jpeg' };
  }
}

// ===== SCROLL REVEAL =====
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add('in');
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.12 });

function observeReveals(root = document) {
  root.querySelectorAll('.reveal, .step, .stat, .sell').forEach(el => {
    el.classList.add('reveal');
    io.observe(el);
  });
}

// ===== REUSABLE COMPONENTS =====
function strengthChip(a) {
  if (a.ts) return `<span class="chip">TS ${num(a.ts)}</span>`;
  if (a.level) return `<span class="chip">Lv. ${a.level}</span>`;
  return '';
}

function accountCard(a) {
  const sold = a.status === 'sold';
  const isNew = !sold && a.added <= 3;

  const flags = `
    <div class="acc-flags">
      ${a.live ? '' : '<span class="badge badge-demo">Demo</span>'}
      ${sold ? '<span class="badge badge-sold">Sold</span>' : ''}
      ${isNew ? '<span class="badge badge-new">New</span>' : ''}
    </div>`;

  const big = a.ts
    ? `<b>${num(a.ts)}</b><small>team strength</small>`
    : a.level ? `<b>${a.level}</b><small>level</small>` : '';

  const cover = `
    <div class="acc-cover">
      ${a.cover ? `<img src="${esc(a.cover)}" alt="Team screenshot" loading="lazy">` : ''}
      ${flags}
      ${big ? `<div class="acc-ts">${big}</div>` : ''}
    </div>`;

  const tags = a.tags.map(t => `<span class="chip">${t}</span>`).join('');

  const actions = sold
    ? '<span class="badge badge-sold">Unavailable</span>'
    : `<div class="acc-actions">
         <a href="#account=${a.id}" class="btn btn-primary acc-btn">View details</a>
         <a href="${waLink(a)}" class="btn btn-wa" target="_blank" rel="noopener" aria-label="Enquire on WhatsApp">💬</a>
       </div>`;

  return `
    <article class="acc ${sold ? 'is-sold' : ''}">
      ${cover}
      <div class="acc-body">
        <div class="acc-top">
          <span class="tag-div">${a.division}</span>
          <span class="acc-id">${a.id}</span>
        </div>
        <h3>${a.title}</h3>
        ${tags ? `<div class="acc-meta">${tags}</div>` : ''}
        <div class="acc-stats">
          <div><b>${a.players}</b><small>Players</small></div>
          <div><b>${a.coins}</b><small>Coins</small></div>
          <div><b>${a.gp}</b><small>GP</small></div>
        </div>
        <div class="acc-cards">
          <div><b>${a.epic}</b><small>Epic</small></div>
          <div><b>${a.legendary}</b><small>Legend</small></div>
          <div><b>${a.bigTime}</b><small>Big Time</small></div>
          <div><b>${a.showTime}</b><small>Show Time</small></div>
        </div>
      </div>
      <div class="acc-bottom">
        <span class="price">${rupees(a.price)}</span>
        ${actions}
      </div>
    </article>`;
}

function playerCard(p) {
  return `
    <div class="player">
      <div class="ovr">${p.ovr}</div>
      <div class="pos">${p.pos}</div>
      <div class="avatar">${p.icon}</div>
      <div class="pname">${p.name}</div>
      <small>${p.tag}</small>
    </div>`;
}

function renderList(selector, list, builder, emptyHtml) {
  const box = $(selector);
  if (!box) return;
  box.innerHTML = list.length
    ? list.map(builder).join('')
    : (emptyHtml || '<p class="notice">No accounts to show yet.</p>');
  observeReveals(box);
}

// ===== DATA (database first, demo as fallback) =====
let accounts = demoAccounts;
let usingLive = false;
let available = [];
let featuredList = [];
let recentList = [];
let soldList = [];
let loadFailed = false;

function fromRow(r) {
  const days = Math.max(0, Math.floor((Date.now() - new Date(r.created_at).getTime()) / 86400000));
  return {
    id: String(r.listing_code).replace(/[^A-Za-z0-9_-]/g, ''),
    rawTitle: r.title,
    title: esc(r.title),
    division: esc(r.division),
    ts: r.team_strength ? Number(r.team_strength) : null,
    level: r.level ? Number(r.level) : null,
    players: Number(r.players),
    coins: esc(r.coins),
    gp: esc(r.gp),
    price: Number(r.price),
    epic: Number(r.epic_cards || 0),
    legendary: Number(r.legendary_cards || 0),
    bigTime: Number(r.big_time_cards || 0),
    showTime: Number(r.show_time_cards || 0),
    paid: Number(r.paid_cards || 0),
    cover: pubUrl(r.cover_path),
    shots: (r.shot_paths || []).map(pubUrl).filter(Boolean),
    video: pubUrl(r.video_path),
    featured: !!r.featured,
    status: r.status === 'sold' ? 'sold' : 'available',
    added: days,
    tags: (r.tags && r.tags.length ? r.tags : ['Konami ID']).map(esc),
    highlights: (r.highlights || []).map(esc),
    notes: esc(r.notes || ''),
    live: true
  };
}

async function loadListings() {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 7000);
  try {
    const url = `${SUPABASE_URL}/rest/v1/listings?select=*&status=in.(available,sold)&order=created_at.desc&limit=200`;
    const res = await fetch(url, { headers: { apikey: SUPABASE_KEY }, signal: ctrl.signal });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const rows = await res.json();
    return Array.isArray(rows) ? rows.map(fromRow) : [];
  } finally {
    clearTimeout(timer);
  }
}

function recompute() {
  available = accounts.filter(a => a.status === 'available');
  featuredList = available.filter(a => a.featured);
  recentList = [...available].sort((a, b) => a.added - b.added).slice(0, 4);
  soldList = accounts.filter(a => a.status === 'sold');
}

// ===== MARKETPLACE: SEARCH, FILTERS, SORTING =====
const searchInput = $('#searchInput');
const minPrice = $('#minPrice');
const maxPrice = $('#maxPrice');
const divisionFilter = $('#divisionFilter');
const sortSelect = $('#sortSelect');
const resetBtn = $('#resetBtn');

function fillDivisions() {
  const keep = divisionFilter.value;
  divisionFilter.innerHTML = '<option value="all">All divisions</option>';
  [...new Set(available.map(a => a.division))].sort().forEach(d => {
    const opt = document.createElement('option');
    opt.value = d;
    opt.innerHTML = d;
    divisionFilter.appendChild(opt);
  });
  divisionFilter.value = [...divisionFilter.options].some(o => o.value === keep) ? keep : 'all';
}

const byStrength = (a, b) => (b.ts || 0) - (a.ts || 0);
const sorters = {
  newest:    (a, b) => a.added - b.added,
  priceLow:  (a, b) => a.price - b.price,
  priceHigh: (a, b) => b.price - a.price,
  strength:  byStrength,
  level:     byStrength,
  players:   (a, b) => b.players - a.players
};

function getFiltered() {
  const q = searchInput.value.trim().toLowerCase();
  let min = parseInt(minPrice.value, 10);
  let max = parseInt(maxPrice.value, 10);
  if (isNaN(min)) min = 0;
  if (isNaN(max)) max = Infinity;
  if (min > max) [min, max] = [max, min];

  const div = divisionFilter.value;

  return available
    .filter(a => {
      const haystack = [a.id, a.title, a.division, ...a.tags].join(' ').toLowerCase();
      return (!q || haystack.includes(q))
        && a.price >= min
        && a.price <= max
        && (div === 'all' || a.division === div);
    })
    .sort(sorters[sortSelect.value] || sorters.newest);
}

let quickDivs = [];

function renderQuickFilters() {
  const box = $('#quickFilters');
  if (!box) return;
  quickDivs = [...new Set(available.map(a => a.division))].sort();
  const current = divisionFilter.value;
  box.innerHTML =
    `<button type="button" class="qf ${current === 'all' ? 'on' : ''}" data-i="-1">All</button>` +
    quickDivs.map((d, i) =>
      `<button type="button" class="qf ${current === d ? 'on' : ''}" data-i="${i}">${d}</button>`
    ).join('');
}

function renderMarket() {
  const list = getFiltered();
  const filtered = searchInput.value.trim() || minPrice.value || maxPrice.value || divisionFilter.value !== 'all';
  const empty = `
    <div class="empty">
      <strong>${filtered ? 'Nothing matches those filters' : 'No accounts yet'}</strong>
      ${filtered
        ? 'Try a wider price range or another division.'
        : 'New accounts appear here after the admin approves them. Check back soon.'}
      ${filtered ? '<button type="button" class="btn btn-outline" data-clear>Clear filters</button>' : ''}
    </div>`;
  renderList('#marketGrid', list, accountCard, empty);
  $('#marketCount').textContent =
    `${list.length} of ${available.length} ${usingLive ? '' : 'demo '}listings`;
  renderQuickFilters();
}

const quickBox = $('#quickFilters');
if (quickBox) {
  quickBox.addEventListener('click', (e) => {
    const b = e.target.closest('.qf');
    if (!b) return;
    const i = Number(b.dataset.i);
    divisionFilter.value = i < 0 ? 'all' : quickDivs[i];
    renderMarket();
  });
}

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-clear]')) resetBtn.click();
});

let searchTimer;
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(renderMarket, 200);
});
[minPrice, maxPrice].forEach(el => el.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(renderMarket, 300);
}));
divisionFilter.addEventListener('change', renderMarket);
sortSelect.addEventListener('change', renderMarket);

resetBtn.addEventListener('click', () => {
  searchInput.value = '';
  minPrice.value = '';
  maxPrice.value = '';
  divisionFilter.value = 'all';
  sortSelect.value = 'newest';
  renderMarket();
  showToast('Filters reset');
});

// ===== ACCOUNT DETAIL PAGE =====
const mainEl = $('main');
const detailView = $('#detailView');
let savedScroll = 0;
let detailOpen = false;

function galleryHTML(a) {
  const urls = [a.cover, ...(a.shots || [])].filter(Boolean);
  if (!urls.length) return '';
  const [first, ...rest] = urls;
  return `
    <div class="gallery">
      <a class="g-main" href="${esc(first)}" target="_blank" rel="noopener">
        <img src="${esc(first)}" alt="Team screenshot">
      </a>
      ${rest.length ? `<div class="g-thumbs">${rest.map(u =>
        `<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="Account screenshot" loading="lazy"></a>`
      ).join('')}</div>` : ''}
    </div>`;
}

function detailHTML(a) {
  const sold = a.status === 'sold';
  const similar = accounts
    .filter(x => x.id !== a.id && x.status === 'available')
    .sort((x, y) => Math.abs(x.price - a.price) - Math.abs(y.price - a.price))
    .slice(0, 2);
  const strengthSpec = a.ts
    ? `<div class="spec"><b>${num(a.ts)}</b><small>Team strength</small></div>`
    : `<div class="spec"><b>${a.level || '-'}</b><small>Level</small></div>`;

  return `
    <div class="detail-bar">
      <a href="#marketplace" class="back-link">← Back to marketplace</a>
      <button type="button" class="share-btn" id="shareBtn">Copy link</button>
    </div>

    ${sold ? `<div class="sold-banner">This ${a.live ? '' : 'demo '}account has been sold.</div>` : ''}

        <div class="detail-hero">
      <div class="badges">
        ${a.live ? '' : '<span class="badge badge-demo">Demo</span>'}
        ${sold ? '<span class="badge badge-sold">Sold</span>' : '<span class="badge badge-new">Available</span>'}
        <span class="tag-div">${a.division}</span>
      </div>
      ${a.ts ? `<div class="detail-ts"><b>${num(a.ts)}</b><small>team strength</small></div>` : ''}
      <h1>${a.title}</h1>
      <div class="acc-meta">
        ${a.tags.map(t => `<span class="chip">${t}</span>`).join('')}
      </div>
      <div class="detail-price ${sold ? 'sold' : ''}">${rupees(a.price)}</div>
      <div class="acc-id">Listing ID: ${a.id}</div>
    </div>

    ${galleryHTML(a)}

    ${a.video ? `
    <div class="panel">
      <h2>Account video</h2>
      <video class="detail-video" controls playsinline preload="metadata" src="${esc(a.video)}"></video>
    </div>` : ''}

    <div class="spec-grid">
      <div class="spec"><b>${a.players}</b><small>Players</small></div>
      <div class="spec"><b>${a.coins}</b><small>Coins</small></div>
      <div class="spec"><b>${a.gp}</b><small>GP</small></div>
      ${strengthSpec}
      <div class="spec"><b>${a.division.replace('Division ', 'D')}</b><small>Division</small></div>
      <div class="spec"><b>${a.added}d</b><small>Listed ago</small></div>
      <div class="spec"><b>${a.epic}</b><small>Epic cards</small></div>
      <div class="spec"><b>${a.legendary}</b><small>Legendary</small></div>
      <div class="spec"><b>${a.bigTime}</b><small>Big Time</small></div>
      <div class="spec"><b>${a.showTime}</b><small>Show Time</small></div>
      <div class="spec"><b>${a.paid}</b><small>Paid cards</small></div>
    </div>

    ${a.highlights.length ? `
    <div class="panel">
      <h2>Highlights</h2>
      <ul class="check-list">${a.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
    </div>` : ''}

    ${a.notes ? `
    <div class="panel">
      <h2>About this account</h2>
      <p>${a.notes}</p>
    </div>` : ''}

    <div class="panel safety">
      <h2>Stay safe</h2>
      <ul class="check-list">
        <li>Only Konami ID accounts are accepted here.</li>
        <li>Never type or post your password, OTP or recovery code on this website or in any public place.</li>
        <li>Pay only ef'umar, using details sent from our official WhatsApp number. Never pay a seller directly.</li>
        <li>Confirm all details and the price on WhatsApp before paying.</li>
      </ul>
    </div>

    ${similar.length ? `
      <h2 class="sub">Similar <span class="grad">Accounts</span></h2>
      <div class="grid">${similar.map(accountCard).join('')}</div>` : ''}

    <div class="buy-bar">
      <span class="price">${rupees(a.price)}</span>
      ${sold
        ? '<span class="btn btn-primary disabled">Sold</span>'
        : `<a href="${waLink(a)}" class="btn btn-primary btn-chat" target="_blank" rel="noopener">Message on WhatsApp</a>`}
    </div>`;
}

function openDetail(a) {
  if (!detailOpen) savedScroll = window.scrollY;
  detailView.innerHTML = detailHTML(a);
  mainEl.hidden = true;
  detailView.hidden = false;
  document.body.classList.add('in-detail');
  detailOpen = true;
  window.scrollTo(0, 0);
  observeReveals(detailView);
  document.title = `${a.rawTitle || a.title} | ef'umar eFootball Market`;

  $('#shareBtn').addEventListener('click', () => {
    const url = location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url)
        .then(() => showToast('Link copied'))
        .catch(() => showToast('Could not copy the link'));
    } else {
      showToast('Copy is not supported here');
    }
  });
}

function closeDetail() {
  if (!detailOpen) return false;
  detailView.hidden = true;
  detailView.innerHTML = '';
  mainEl.hidden = false;
  document.body.classList.remove('in-detail');
  document.title = "ef'umar eFootball Market";
  detailOpen = false;
  return true;
}

function routeNow() {
  const m = location.hash.match(/^#account=(.+)$/);
  if (m) {
    const acc = accounts.find(x => x.id === decodeURIComponent(m[1]));
    if (acc) { openDetail(acc); return; }
    showToast('Account not found');
  }
  const wasOpen = closeDetail();
  if (wasOpen) {
    const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, savedScroll);
  }
}

// Soft fade when an account page opens or closes
let routedOnce = false;
function route() {
  const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wantsDetail = /^#account=/.test(location.hash);
  if (routedOnce && wantsDetail !== detailOpen && document.startViewTransition && !calm) {
    document.startViewTransition(() => routeNow());
  } else {
    routeNow();
  }
  routedOnce = true;
}
window.addEventListener('hashchange', route);

// ===== RENDER EVERYTHING =====

function renderAll() {
  recompute();
  fillDivisions();
  renderMarket();
  renderList('#featuredGrid', featuredList, accountCard);
  renderList('#recentGrid', recentList, accountCard);
  renderList('#soldGrid', soldList, accountCard);
  renderHeroTicket();

  const statNums = document.querySelectorAll('.stat strong[data-count]');
  if (statNums[0]) statNums[0].textContent = available.length;
  if (statNums[1]) statNums[1].textContent = soldList.length;

  // The notice shows while demo accounts are displayed, or when loading failed
  const notice = document.querySelector('section.notice');
  if (notice) {
    notice.hidden = usingLive;
    notice.innerHTML = loadFailed
      ? `<strong>We could not load the latest listings.</strong> You are seeing demo examples, not real accounts. Check your connection. <button type="button" class="btn btn-outline" data-reload>Try again</button>`
      : `<strong>Demo listings.</strong> The accounts below are examples until real listings are approved. We accept Konami ID accounts only and never ask for passwords, OTPs or recovery codes.`;
  }
}

// The big ticket on the homepage: a featured account, or the first available one
function renderHeroTicket() {
  const box = $('#heroTicket');
  if (!box) return;
  const pick = featuredList[0] || available[0];
  box.innerHTML = pick
    ? `<p class="hero-ticket-label">Featured account</p>${accountCard(pick)}`
    : '';
}
  
function showLoading() {
  const skeleton = '<div class="skel" aria-hidden="true"></div>'.repeat(2);
  ['#marketGrid', '#featuredGrid', '#recentGrid', '#soldGrid'].forEach(sel => {
    $(sel).innerHTML = skeleton;
  });
}

async function init() {
  showLoading();
  loadFailed = false;
  try {
    const rows = await loadListings();
    if (rows.length) {
      accounts = rows;
      usingLive = true;
    } else {
      accounts = demoAccounts;
      usingLive = false;
    }
  } catch (err) {
    console.warn('Could not load listings, showing demo data.', err);
    accounts = demoAccounts;
    usingLive = false;
    loadFailed = true;
  }
  renderAll();
  route();
}

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-reload]')) init();
});
renderList('#playerGrid', players, playerCard);
init();


// ===== MOBILE MENU =====
const menuBtn = $('#menuBtn');
const nav = $('#nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// ===== "COMING SOON" PLACEHOLDER LINKS =====
document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-soon]');
  if (link) {
    e.preventDefault();
    showToast('This page is coming in a later stage');
  }
});

// ===== SCROLL REVEAL (static sections) =====
observeReveals();

// ===== FOOTER YEAR =====
$('#year').textContent = new Date().getFullYear();

// ===== SELLER SUBMISSION FORM (saves to Supabase) =====
(function () {
  const form = $('#sellForm');
  if (!form) return;

  const result = $('#sellResult');
  const loginSel = $('#fLogin');
  const loginWarn = $('#loginWarn');
  const submitBtn = $('#submitBtn');
  const desc = $('#fDesc');
  const shots = $('#fShots');
  const video = $('#fVideo');
  const mainInput = $('#fMain');
  const preview = $('#shotPreview');
  const mainPreview = $('#mainPreview');
  const videoPreview = $('#videoPreview');
  const modal = $('#submitModal');

  const MAX_SHOTS = 5;
  const MAX_MB = 5;
  const MAX_MAIN_MB = 15;
  const MAX_VIDEO_MB = 50;
  const ALLOWED = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
  const VIDEO_TYPES = { 'video/mp4': 'mp4', 'video/quicktime': 'mov', 'video/webm': 'webm', 'video/3gpp': '3gp' };
  const EXT_TYPES = { mp4: 'video/mp4', m4v: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm', '3gp': 'video/3gpp' };
  const SENSITIVE = /(password|passcode|\botp\b|recovery code|security code|verification code)/i;
  const BUCKET = 'submission-screenshots';
  const VIDEO_BUCKET = 'submission-videos';

  let previewUrls = [];
  let mainUrls = [];
  let videoUrl = null;
  let sending = false;
  let draft = null; // keeps a saved submission so a failed upload can be retried

  // A visible line under the Submit button that says which step stopped
  let statusEl = $('#submitStatus');
  if (!statusEl) {
    statusEl = document.createElement('p');
    statusEl.id = 'submitStatus';
    statusEl.className = 'err';
    submitBtn.insertAdjacentElement('afterend', statusEl);
  }
  const setStatus = (msg) => { statusEl.textContent = msg || ''; };

  // ----- success popup (safe if the popup HTML is missing) -----
  function openModal(ref) {
    if (!modal) {
      showToast('Submitted! Reference ' + ref);
      result.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const refEl = $('#modalRef');
    if (refEl) refEl.textContent = ref;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    const ok = $('#modalOk');
    if (ok) ok.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  if (modal) {
    const ok = $('#modalOk');
    if (ok) ok.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
  }

  // ----- helpers -----
  function setError(input, msg) {
    const field = input.closest('.field');
    const err = field.querySelector('.err');
    field.classList.toggle('invalid', !!msg);
    err.textContent = msg || '';
    return !msg;
  }

  function cleanPhone(raw) {
    let d = raw.replace(/\D/g, '');
    if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
    if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
    return d;
  }

  function newId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    const b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  }

  function videoInfo(file) {
    if (VIDEO_TYPES[file.type]) return { mime: file.type, ext: VIDEO_TYPES[file.type] };
    const m = /\.([a-z0-9]+)$/i.exec(file.name || '');
    const ext = m ? m[1].toLowerCase() : '';
    if (EXT_TYPES[ext]) {
      const mime = EXT_TYPES[ext];
      return { mime, ext: VIDEO_TYPES[mime] };
    }
    return null;
  }

  const val = (name) => form.elements[name].value.trim();
  const intVal = (name) => parseInt(form.elements[name].value, 10);

  // ----- live behaviour -----
  loginSel.addEventListener('change', () => {
    const blocked = loginSel.value && loginSel.value !== 'konami';
    loginWarn.hidden = !blocked;
    submitBtn.disabled = blocked;
    setError(loginSel, '');
  });

  desc.addEventListener('input', () => {
    $('#descCount').textContent = `${desc.value.length} / 600`;
  });

  function clearPreviews() {
    previewUrls.forEach(u => URL.revokeObjectURL(u));
    previewUrls = [];
    preview.innerHTML = '';
  }

  function clearMain() {
    mainUrls.forEach(u => URL.revokeObjectURL(u));
    mainUrls = [];
    if (mainPreview) mainPreview.innerHTML = '';
  }

  function clearVideo() {
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    videoUrl = null;
    if (videoPreview) {
      videoPreview.pause();
      videoPreview.removeAttribute('src');
      videoPreview.hidden = true;
    }
  }

  shots.addEventListener('change', () => {
    clearPreviews();
    const err = shots.closest('.field').querySelector('.err');
    err.textContent = '';
    const files = [...shots.files];

    if (files.length > MAX_SHOTS) {
      err.textContent = `Please choose up to ${MAX_SHOTS} screenshots.`;
      shots.value = '';
      return;
    }
    const bad = files.find(f => !ALLOWED[f.type] || f.size > MAX_MB * 1024 * 1024);
    if (bad) {
      err.textContent = `JPG, PNG or WebP only, up to ${MAX_MB} MB each.`;
      shots.value = '';
      return;
    }
    files.forEach(f => {
      const url = URL.createObjectURL(f);
      previewUrls.push(url);
      const img = document.createElement('img');
      img.src = url;
      img.alt = 'Screenshot preview';
      preview.appendChild(img);
    });
  });

  mainInput.addEventListener('change', () => {
    clearMain();
    const field = mainInput.closest('.field');
    const err = field.querySelector('.err');
    field.classList.remove('invalid');
    err.textContent = '';
    const file = mainInput.files[0];
    if (!file) return;

    if (!ALLOWED[file.type]) {
      err.textContent = 'Please choose a JPG, PNG or WebP image.';
      mainInput.value = '';
      return;
    }
    if (file.size > MAX_MAIN_MB * 1024 * 1024) {
      err.textContent = `Image must be ${MAX_MAIN_MB} MB or smaller.`;
      mainInput.value = '';
      return;
    }
    const url = URL.createObjectURL(file);
    mainUrls.push(url);
    const img = document.createElement('img');
    img.src = url;
    img.alt = 'Main team screenshot preview';
    mainPreview.appendChild(img);
  });

  video.addEventListener('change', () => {
    clearVideo();
    const err = video.closest('.field').querySelector('.err');
    video.closest('.field').classList.remove('invalid');
    err.textContent = '';
    const file = video.files[0];
    if (!file) return;

    if (!videoInfo(file)) {
      err.textContent = 'Please choose an MP4, MOV or WebM video.';
      video.value = '';
      return;
    }
    if (file.size > MAX_VIDEO_MB * 1024 * 1024) {
      err.textContent = `Video must be ${MAX_VIDEO_MB} MB or smaller (about 1 minute).`;
      video.value = '';
      return;
    }
    if (videoPreview) {
      videoUrl = URL.createObjectURL(file);
      videoPreview.src = videoUrl;
      videoPreview.hidden = false;
    }
  });

  // ----- validation -----
  function validate() {
    const f = form.elements;
    const results = [];
    const countCheck = (name, label) => {
      const n = intVal(name);
      return setError(f[name], n >= 0 && n <= 1000 ? '' : `Enter the number of ${label} (0 or more).`);
    };

    results.push(setError(f.login, !f.login.value ? 'Please choose a login method.'
      : f.login.value !== 'konami' ? 'Only Konami ID accounts are accepted.' : ''));

            results.push(setError(f.name, val('name').length < 2 ? 'Please enter your name.' : ''));

    results.push(setError(f.phone, /^[6-9]\d{9}$/.test(cleanPhone(f.phone.value)) ? ''
      : 'Enter a valid 10-digit Indian mobile number.'));

    const uname = val('username');
    results.push(setError(f.username,
      uname.length < 2 || uname.length > 30 ? 'Enter your eFootball username (2 to 30 characters).'
      : /[@<>]/.test(uname) ? 'Enter your in-game username, not an email address.'
      : SENSITIVE.test(uname) ? 'Please enter only your username.' : ''));

    results.push(setError(f.division, f.division.value ? '' : 'Please choose a division.'));

    const strength = intVal('strength');
    results.push(setError(f.strength, strength >= 1 && strength <= 20000 ? '' : 'Enter your team strength.'));

    const players = intVal('players');
    results.push(setError(f.players, players >= 1 && players <= 1000 ? '' : 'Enter 1 to 1000.'));

    const price = intVal('price');
    results.push(setError(f.price, price >= 100 && price <= 1000000 ? '' : 'Enter ₹100 to ₹10,00,000.'));

    results.push(setError(f.coins, val('coins') ? '' : 'Enter your coins, e.g. 800K.'));
    results.push(setError(f.gp, val('gp') ? '' : 'Enter your GP, e.g. 60K.'));

    results.push(countCheck('epic', 'Epic cards'));
    results.push(countCheck('legendary', 'Legendary cards'));
    results.push(countCheck('bigtime', 'Big Time cards'));
    results.push(countCheck('showtime', 'Show Time cards'));
    results.push(countCheck('paid', 'paid cards'));

    const d = val('desc');
    results.push(setError(f.desc, d.length < 20 ? 'Please write at least 20 characters.'
      : SENSITIVE.test(d) ? 'Please remove any mention of passwords, OTPs or codes.' : ''));

    const mFile = mainInput.files[0];
    results.push(setError(mainInput,
      !mFile ? 'The main team screenshot is required.'
      : !ALLOWED[mFile.type] ? 'Please choose a JPG, PNG or WebP image.'
      : mFile.size > MAX_MAIN_MB * 1024 * 1024 ? `Image must be ${MAX_MAIN_MB} MB or smaller.` : ''));

    const vFile = video.files[0];
    results.push(setError(video,
      !vFile ? 'A video of your account is required.'
      : !videoInfo(vFile) ? 'Please choose an MP4, MOV or WebM video.'
      : vFile.size > MAX_VIDEO_MB * 1024 * 1024 ? `Video must be ${MAX_VIDEO_MB} MB or smaller.` : ''));

    const mediaBox = $('#cMedia');
    const checksOk = $('#cOwn').checked && $('#cSafe').checked && $('#cTerms').checked
      && (!mediaBox || mediaBox.checked);
    $('#checksErr').textContent = checksOk ? '' : 'Please tick all the boxes to continue.';
    results.push(checksOk);

    return results.every(Boolean);
  }

  // ----- network helpers -----
  async function timedFetch(url, options, ms) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      return await fetch(url, { ...options, signal: ctrl.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  async function uploadImage(path, blob, mime) {
    const res = await timedFetch(
      `${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`,
      {
        method: 'POST',
        headers: { apikey: SUPABASE_KEY, 'Content-Type': mime, 'x-upsert': 'false' },
        body: blob
      },
      60000
    );
    if (!res.ok) {
      const tx = await res.text().catch(() => '');
      if (/duplicate/i.test(tx)) return; // already uploaded on an earlier try
      throw new Error('Screenshot upload failed: HTTP ' + res.status);
    }
  }

  async function uploadShots(folder, files) {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      await uploadImage(`${folder}/${i + 1}.${ALLOWED[file.type]}`, file, file.type);
    }
  }

  function uploadVideo(path, file, mime, onProgress) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${SUPABASE_URL}/storage/v1/object/${VIDEO_BUCKET}/${path}`);
      xhr.setRequestHeader('apikey', SUPABASE_KEY);
      xhr.setRequestHeader('Content-Type', mime);
      xhr.setRequestHeader('x-upsert', 'false');
      xhr.timeout = 10 * 60 * 1000;
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
      };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) resolve();
        else if (/duplicate/i.test(xhr.responseText || '')) resolve();
        else reject(new Error('Video upload failed: HTTP ' + xhr.status));
      };
      xhr.onerror = () => reject(new Error('Video upload failed: network'));
      xhr.ontimeout = () => reject(new Error('Video upload failed: timeout'));
      xhr.send(file);
    });
  }

  async function saveSubmission(row) {
    const res = await timedFetch(
      `${SUPABASE_URL}/rest/v1/submissions`,
      {
        method: 'POST',
        headers: {
          apikey: SUPABASE_KEY,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify(row)
      },
      20000
    );
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error('Save failed: HTTP ' + res.status + ' ' + text);
    }
  }

  // ----- WhatsApp message (with reference code) -----
  function buildMessage(ref, shotCount) {
    const f = form.elements;
    return [
      "Hi ef'umar, I just submitted my eFootball account (Konami ID) for review.",
      `Reference: ${ref}`,
      '',
            `Name: ${val('name')}`,
      `eFootball username: ${val('username')}`,
      `WhatsApp: +91 ${cleanPhone(f.phone.value)}`,
      `Division: ${f.division.value}`,
      `Team strength: ${f.strength.value}`,
      `Players: ${f.players.value}`,
      `Epic cards: ${f.epic.value}`,
      `Legendary cards: ${f.legendary.value}`,
      `Big Time cards: ${f.bigtime.value}`,
      `Show Time cards: ${f.showtime.value}`,
      `Paid cards: ${f.paid.value}`,
      `Coins: ${val('coins')}`,
      `GP: ${val('gp')}`,
      `Asking price: ${rupees(intVal('price'))}`,
      `Description: ${val('desc')}`,
      '',
      'I uploaded my main team screenshot and account video.',
      shotCount ? `I uploaded ${shotCount} more screenshot(s).` : 'I did not upload extra screenshots.',
      'I have NOT shared any password, OTP or recovery code.'
    ].join('\n');
  }

  // ----- submit -----
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    setStatus('');

    if (!validate()) {
      const firstBad = form.querySelector('.invalid, #checksErr:not(:empty)');
      if (firstBad) firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast('Please fix the highlighted fields');
      return;
    }

    // Bot trap: real people never see or fill this hidden field
    if (form.elements.website && form.elements.website.value) {
      form.reset();
      showToast('Submitted. Thank you!');
      return;
    }

    sending = true;
    const originalLabel = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';
    let step = 'saving your details';

    try {
      const f = form.elements;
      const vFile = video.files[0];
      const vInfo = videoInfo(vFile);
      const files = [...shots.files];

      if (draft && Date.now() - draft.at > 25 * 60 * 1000) draft = null;

      if (!draft) {
        const id = newId();
        draft = {
          id,
          at: Date.now(),
          coverPath: `${id}/cover.jpg`,
          videoPath: `${id}/video.${vInfo.ext}`,
          shotPaths: files.map((file, i) => `${id}/${i + 1}.${ALLOWED[file.type]}`),
          saved: false,
          coverDone: false,
          videoDone: false,
          shotsDone: false,
          shotsFailed: false
        };
      }

      // 1. Save the submission (this is where the limits apply)
      if (!draft.saved) {
        const strength = intVal('strength');
        await saveSubmission({
          id: draft.id,
          seller_name: val('name'),
                    seller_phone: cleanPhone(f.phone.value),
          seller_username: val('username'),
          title: `${f.division.value} account, ${num(strength)} team strength`,
          division: f.division.value,
          team_strength: strength,
          players: intVal('players'),
          coins: val('coins'),
          gp: val('gp'),
          price: intVal('price'),
          epic_cards: intVal('epic'),
          legendary_cards: intVal('legendary'),
          big_time_cards: intVal('bigtime'),
          show_time_cards: intVal('showtime'),
          paid_cards: intVal('paid'),
          description: val('desc'),
          screenshot_paths: draft.shotPaths,
          cover_path: draft.coverPath,
          video_path: draft.videoPath
        });
        draft.saved = true;
      }

      // 2. Upload the main team screenshot
      if (!draft.coverDone) {
        step = 'preparing the main photo';
        submitBtn.textContent = 'Preparing main photo...';
        const prepared = await coverBlob(mainInput.files[0]);
        if (prepared.blob.size > MAX_MB * 1024 * 1024) {
          throw new Error('Main screenshot is too large. Please choose a smaller image');
        }
        step = 'uploading the main photo';
        submitBtn.textContent = 'Uploading main photo...';
        try {
          await uploadImage(draft.coverPath, prepared.blob, prepared.mime);
        } catch (upErr) {
          console.warn(upErr);
          throw new Error('Main screenshot upload failed (' + String((upErr && upErr.message) || upErr).slice(0, 60) + ')');
        }
        draft.coverDone = true;
      }

      // 3. Upload the required video
      if (!draft.videoDone) {
        step = 'uploading the video';
        submitBtn.textContent = 'Uploading video 0%';
        await uploadVideo(draft.videoPath, vFile, vInfo.mime, (p) => {
          submitBtn.textContent = `Uploading video ${p}%`;
        });
        draft.videoDone = true;
      }

      // 4. Upload optional extra screenshots
      if (files.length && !draft.shotsDone) {
        step = 'uploading extra screenshots';
        submitBtn.textContent = 'Uploading screenshots...';
        try {
          await uploadShots(draft.id, files);
          draft.shotsDone = true;
        } catch (upErr) {
          console.warn(upErr);
          draft.shotsFailed = true;
        }
      }

      const ref = draft.id.slice(0, 8).toUpperCase();
const note = draft.shotsFailed
  ? ' Some extra screenshots could not upload. We may ask you to send them again.'
  : '';
$('#resultRef').textContent =
  `Reference: ${ref}. Your account is saved and waiting for admin review. Nothing is listed until it is approved.${note}`;
      setStatus('');
      form.hidden = true;
      result.hidden = false;
      draft = null;
      openModal(ref);
    } catch (err) {
      console.warn(err);
      const m = String((err && err.message) || '');
      const detail = [err && err.name, (err && err.reason) || m].filter(Boolean).join(': ').slice(0, 140);
      if (m.includes('rate_limit_phone')) {
        showToast('Too many submissions from this number today. Please try again tomorrow.');
        setStatus('Too many submissions from this number today. Please try again tomorrow.');
      } else if (m.includes('rate_limit_global')) {
        showToast('We are very busy right now. Please try again in an hour.');
        setStatus('We are very busy right now. Please try again in an hour.');
      } else {
        showToast('Something stopped. See the red message under the button.');
        setStatus(`Stopped while ${step}. ${detail}. Tap Submit again to retry.`);
      }
    } finally {
      sending = false;
      submitBtn.innerHTML = originalLabel;
      submitBtn.disabled = !!(loginSel.value && loginSel.value !== 'konami');
    }
  });

  // ----- reset -----
  function resetAll() {
    form.reset();
    clearPreviews();
    clearMain();
    clearVideo();
    setStatus('');
    draft = null;
    form.querySelectorAll('.field').forEach(fl => {
      fl.classList.remove('invalid');
      const er = fl.querySelector('.err');
      if (er) er.textContent = '';
    });
    $('#checksErr').textContent = '';
    $('#descCount').textContent = '0 / 600';
    loginWarn.hidden = true;
    submitBtn.disabled = false;
    $('#resultRef').textContent = '';
    
    result.hidden = true;
    form.hidden = false;
  }

  $('#resultReset').addEventListener('click', () => {
    resetAll();
    $('#sell-form').scrollIntoView({ behavior: 'smooth' });
  });
})();

// ===== STAGE 6: CONTACT & WHATSAPP =====
(function () {
  const SENSITIVE = /(password|passcode|\botp\b|recovery code|security code|verification code)/i;

  const waUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  const QUICK = {
    buy:      "Hi ef'umar, I want to buy an eFootball account. Can you help me?",
    sell:     "Hi ef'umar, I want to sell my eFootball account (Konami ID).",
    question: "Hi ef'umar, I have a question about your eFootball marketplace.",
    report:   "Hi ef'umar, I want to report a problem."
  };

  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = waUrl(QUICK[a.dataset.wa] || QUICK.question);
  });

  const form = $('#contactForm');
  if (!form) return;

  function setError(input, msg) {
    const field = input.closest('.field');
    field.classList.toggle('invalid', !!msg);
    field.querySelector('.err').textContent = msg || '';
    return !msg;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = form.elements;
    const name = f.cname.value.trim();
    const topic = f.ctopic.value;
    const msg = f.cmsg.value.trim();

    const ok = [
      setError(f.cname, name.length < 2 ? 'Please enter your name.' : ''),
      setError(f.ctopic, topic ? '' : 'Please choose a topic.'),
      setError(f.cmsg, msg.length < 10 ? 'Please write at least 10 characters.'
        : SENSITIVE.test(msg) ? 'Please remove any mention of passwords, OTPs or codes.' : '')
    ].every(Boolean);

    if (!ok) {
      showToast('Please fix the highlighted fields');
      return;
    }

    const text = [
      `Hi ef'umar, this is ${name}.`,
      `Topic: ${topic}`,
      '',
      msg
    ].join('\n');

    const win = window.open(waUrl(text), '_blank', 'noopener');
    if (!win) location.href = waUrl(text);
    form.reset();
    showToast('Opening WhatsApp...');
  });
})();

// ===== STAGE 8: ADMIN LOGIN & DASHBOARD (with optional two-step login) =====
(function () {
  const view = $('#adminView');
  if (!view) return;

  const SESSION_KEY = 'efm_admin_session';
  const BUCKET = 'submission-screenshots';
  const VIDEO_BUCKET = 'submission-videos';
  const SHOT_PATH = /^[0-9a-f-]{36}\/[1-5]\.(jpg|png|webp)$/;
  const COVER_PATH = /^[0-9a-f-]{36}\/cover\.jpg$/;
  const VIDEO_PATH = /^[0-9a-f-]{36}\/video\.(mp4|mov|webm|3gp)$/;
  const MIME = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', mp4: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm', '3gp': 'video/3gpp' };
  const mimeFor = (path) => MIME[String(path).split('.').pop().toLowerCase()] || 'application/octet-stream';
  let session = null;
  let tab = 'pending';
  let data = { subs: [], listings: [] };
  let started = false;
  let mfa = { factorId: null, pending: null };

  // ----- session (kept for this browser tab only) -----
  function readSession() {
    try {
      const s = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
      return s && s.refresh_token ? s : null;
    } catch (e) { return null; }
  }
  function saveSession(s) {
    session = s;
    try {
      if (s) sessionStorage.setItem(SESSION_KEY, JSON.stringify(s));
      else sessionStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  // ----- Supabase auth + API -----
  async function authCall(path, body) {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/${path}`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error('auth ' + res.status);
    return json;
  }

  function toSession(j, email) {
    return {
      access_token: j.access_token,
      refresh_token: j.refresh_token,
      expires_at: j.expires_at || Math.floor(Date.now() / 1000) + (j.expires_in || 3600),
      email: (j.user && j.user.email) || email
    };
  }

  async function token() {
    if (!session) throw new Error('Not signed in');
    if (session.expires_at - 60 < Date.now() / 1000) {
      const j = await authCall('token?grant_type=refresh_token', { refresh_token: session.refresh_token });
      saveSession(toSession(j, session.email));
    }
    return session.access_token;
  }

  async function api(path, opts = {}) {
    const t = await token();
    const res = await fetch(`${SUPABASE_URL}${path}`, {
      ...opts,
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: 'Bearer ' + t,
        'Content-Type': 'application/json',
        ...(opts.headers || {})
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const ct = res.headers.get('content-type') || '';
    return ct.includes('json') ? res.json() : null;
  }

  async function isAdmin() {
    const rows = await api('/rest/v1/admins?select=user_id');
    return Array.isArray(rows) && rows.length > 0;
  }

  async function loadData() {
    const [subs, listings] = await Promise.all([
      api('/rest/v1/submissions?select=*&order=created_at.desc&limit=200'),
      api('/rest/v1/listings?select=*&order=created_at.desc&limit=200')
    ]);
    data = { subs, listings };
  }

  // ----- two-step login helpers -----
  function aalOf(jwt) {
    try {
      let part = String(jwt).split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      part += '='.repeat((4 - (part.length % 4)) % 4);
      return JSON.parse(atob(part)).aal || 'aal1';
    } catch (e) { return 'aal1'; }
  }

  async function loadFactors() {
    const u = await api('/auth/v1/user');
    return (u && u.factors) || [];
  }

  async function verifiedFactorId() {
    const list = await loadFactors();
    const f = list.find(x => x.factor_type === 'totp' && x.status === 'verified');
    return f ? f.id : null;
  }

  async function mfaVerify(factorId, code) {
    const ch = await api(`/auth/v1/factors/${factorId}/challenge`, { method: 'POST', body: JSON.stringify({}) });
    const j = await api(`/auth/v1/factors/${factorId}/verify`, {
      method: 'POST',
      body: JSON.stringify({ challenge_id: ch.id, code })
    });
    saveSession(toSession(j, session.email));
  }

  async function mfaEnroll() {
    // remove half-finished setups first
    const list = await loadFactors();
    for (const f of list.filter(x => x.status !== 'verified')) {
      try { await api(`/auth/v1/factors/${f.id}`, { method: 'DELETE' }); } catch (e) {}
    }
    return api('/auth/v1/factors', {
      method: 'POST',
      body: JSON.stringify({ factor_type: 'totp', friendly_name: 'Authenticator ' + Date.now(), issuer: "ef'umar Market" })
    });
  }

  // After a password sign-in (or a restored session): ask for the code if two-step is on
  async function afterSignIn() {
    view.innerHTML = '<div class="adm-box"><p class="notice">Checking...</p></div>';
    try {
      const fid = await verifiedFactorId();
      mfa.factorId = fid;
      if (fid && aalOf(session.access_token) !== 'aal2') { renderMfaLogin(fid); return; }
      if (!(await isAdmin())) {
        saveSession(null);
        renderLogin('Sign-in failed. Check your details.');
        return;
      }
      showDashboard();
    } catch (err) {
      console.warn(err);
      saveSession(null);
      renderLogin('Please sign in again.');
    }
  }

  // ----- screens -----
  function renderLogin(msg) {
    view.innerHTML = `
      <div class="adm-box">
        <h1>Admin <span class="grad">Login</span></h1>
        <small class="hint">Authorised staff only.</small>
        <form id="admLogin" class="sell-form" novalidate>
          <div class="field">
            <label for="admEmail">Email</label>
            <input type="email" id="admEmail" autocomplete="username">
          </div>
          <div class="field">
            <label for="admPass">Password</label>
            <input type="password" id="admPass" autocomplete="current-password">
          </div>
          <small class="err" id="admErr">${esc(msg || '')}</small>
          <button class="btn btn-primary submit-btn" type="submit">Sign in</button>
          <a href="#top" class="back-link">← Back to site</a>
        </form>
      </div>`;
  }

  function renderMfaLogin(factorId, msg) {
    mfa.factorId = factorId;
    view.innerHTML = `
      <div class="adm-box">
        <h1>Two-step <span class="grad">Login</span></h1>
        <small class="hint">Open your authenticator app and type the 6-digit code.</small>
        <form id="admMfa" class="sell-form" novalidate>
          <div class="field">
            <label for="admCode">6-digit code</label>
            <input type="text" id="admCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="123456">
          </div>
          <small class="err" id="admErr">${esc(msg || '')}</small>
          <button class="btn btn-primary submit-btn" type="submit">Verify</button>
          <button type="button" class="btn btn-outline" data-act="logout">Cancel</button>
        </form>
      </div>`;
  }

  function strengthLabel(r) {
    if (r.team_strength) return `TS ${num(r.team_strength)}`;
    if (r.level) return `Lv. ${esc(r.level)}`;
    return '';
  }

  function subCard(s) {
    const pending = s.status === 'pending';
    const hasCover = COVER_PATH.test(s.cover_path || '');
    const photoCount = (s.screenshot_paths || []).filter(p => SHOT_PATH.test(p)).length + (hasCover ? 1 : 0);
    const hasVideo = VIDEO_PATH.test(s.video_path || '');
    const badge = pending ? 'badge-demo' : s.status === 'approved' ? 'badge-new' : 'badge-sold';
    return `
      <article class="adm-card" data-id="${esc(s.id)}">
        <div class="acc-top">
          <span class="badge ${badge}">${esc(s.status)}</span>
          <span class="acc-id">Ref ${esc(String(s.id).slice(0, 8).toUpperCase())}</span>
        </div>
        <h3>${esc(s.title)}</h3>
        <div class="acc-meta">
          <span class="chip chip-rank">${esc(s.division)}</span>
          <span class="chip">${strengthLabel(s)}</span>
          <span class="chip">${esc(s.players)} players</span>
          <span class="chip">${esc(s.coins)} coins</span>
          <span class="chip">${esc(s.gp)} GP</span>
        </div>
        <div class="acc-cards">
          <div><b>${esc(s.epic_cards)}</b><small>Epic</small></div>
          <div><b>${esc(s.legendary_cards)}</b><small>Legend</small></div>
          <div><b>${esc(s.big_time_cards)}</b><small>Big Time</small></div>
          <div><b>${esc(s.show_time_cards)}</b><small>Show Time</small></div>
        </div>
        <p class="adm-text"><b>Paid cards:</b> ${esc(s.paid_cards)}</p>
        <div class="price">${rupees(Number(s.price))}</div>
        <p class="adm-text">${esc(s.description)}</p>
        <p class="adm-text"><b>Seller:</b> ${esc(s.seller_name)}${s.seller_username ? ` (username: ${esc(s.seller_username)})` : ''} ·
          <a class="link-all" href="https://wa.me/91${esc(s.seller_phone)}" target="_blank" rel="noopener">+91 ${esc(s.seller_phone)}</a></p>
        <p class="adm-text">Submitted ${esc(new Date(s.created_at).toLocaleString('en-IN'))}</p>
        ${s.admin_note ? `<p class="adm-text"><b>Note:</b> ${esc(s.admin_note)}</p>` : ''}
        <div class="adm-video"></div>
        <div class="adm-shots"></div>
        <div class="adm-actions">
          ${hasVideo ? '<button data-act="video">▶ Watch video</button>' : '<span class="chip">No video</span>'}
          ${photoCount ? `<button data-act="shots">Photos (${photoCount})</button>` : ''}
          ${pending ? '<button class="ok" data-act="approve">Approve</button><button data-act="reject">Reject</button>' : ''}
          <button class="danger" data-act="delsub">Delete</button>
        </div>
        <div class="adm-approve" hidden></div>
      </article>`;
  }

  function listCard(l) {
    const badge = l.status === 'available' ? 'badge-new' : l.status === 'sold' ? 'badge-sold' : 'badge-demo';
    const opt = (v) => `<option value="${v}" ${l.status === v ? 'selected' : ''}>${v[0].toUpperCase() + v.slice(1)}</option>`;
    const cover = pubUrl(l.cover_path);
    return `
      <article class="adm-card" data-id="${esc(l.id)}">
        ${cover ? `<div class="acc-cover"><img src="${esc(cover)}" alt="Cover" loading="lazy"></div>` : ''}
        <div class="acc-top">
          <span class="badge ${badge}">${esc(l.status)}</span>
          <span class="acc-id">${esc(l.listing_code)}</span>
        </div>
        <h3>${esc(l.title)}</h3>
        <div class="acc-meta">
          <span class="chip chip-rank">${esc(l.division)}</span>
          <span class="chip">${strengthLabel(l)}</span>
          ${l.featured ? '<span class="chip chip-rank">Featured</span>' : ''}
          ${l.video_path ? '<span class="chip">Video</span>' : ''}
        </div>
        <div class="price">${rupees(Number(l.price))}</div>
        <div class="adm-actions">
          <select data-act="status" aria-label="Listing status">${opt('available')}${opt('sold')}${opt('hidden')}</select>
          <button data-act="feature">${l.featured ? 'Unfeature' : 'Feature'}</button>
          <button data-act="price">Edit price</button>
          <button data-act="title">Edit title</button>
          <button class="danger" data-act="dellist">Delete</button>
        </div>
      </article>`;
  }

  function renderDash() {
    const pending = data.subs.filter(s => s.status === 'pending');
    const reviewed = data.subs.filter(s => s.status !== 'pending');
    const list = tab === 'pending' ? pending : tab === 'reviewed' ? reviewed : data.listings;
    const cards = list.map(tab === 'listings' ? listCard : subCard).join('')
      || '<div class="empty"><strong>Nothing here</strong>No items in this tab yet.</div>';
    const on = (t) => (tab === t ? 'on' : '');

    view.innerHTML = `
      <div class="adm-box">
        <div class="detail-bar">
          <a href="#top" class="back-link">← Back to site</a>
          <button type="button" class="share-btn" data-act="logout">Sign out</button>
        </div>
        <h1>Admin <span class="grad">Dashboard</span></h1>
        <small class="hint">Signed in as ${esc(session.email)}</small>

        <div class="panel mfa-panel">
          <h2>Two-step login</h2>
          ${mfa.factorId
            ? '<p>✅ On for this account. You are asked for a 6-digit code every time you sign in.</p>'
            : `<p>Add a code from an authenticator app for extra protection.</p>
               <button type="button" class="share-btn" data-act="mfasetup">Set up two-step login</button>`}
          <div id="mfaSetup"></div>
        </div>

        <div class="adm-tabs">
          <button data-tab="pending" class="${on('pending')}">Pending (${pending.length})</button>
          <button data-tab="reviewed" class="${on('reviewed')}">Reviewed (${reviewed.length})</button>
          <button data-tab="listings" class="${on('listings')}">Listings (${data.listings.length})</button>
        </div>
        <button type="button" class="share-btn" data-act="refresh">Refresh</button>
        <div class="adm-list">${cards}</div>
      </div>`;
  }

  function renderError() {
    view.innerHTML = `
      <div class="adm-box">
        <p class="notice">Could not load data. Check your connection, or your session may have expired.</p>
        <div class="adm-actions">
          <button data-act="retry">Retry</button>
          <button class="danger" data-act="logout">Sign out</button>
        </div>
      </div>`;
  }

  async function showDashboard() {
    view.innerHTML = '<div class="adm-box"><p class="notice">Loading...</p></div>';
    try {
      await loadData();
      renderDash();
    } catch (err) {
      console.warn(err);
      renderError();
    }
  }

  async function refresh() {
    await loadData();
    const y = window.scrollY;
    renderDash();
    window.scrollTo(0, y);
  }

  async function signOut() {
    try {
      if (session) {
        await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
          method: 'POST',
          headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + session.access_token }
        });
      }
    } catch (e) {}
    mfa = { factorId: null, pending: null };
    saveSession(null);
    renderLogin();
  }

  // ----- two-step setup panel -----
  async function setupMfa() {
    const box = view.querySelector('#mfaSetup');
    box.innerHTML = '<p class="adm-text">Preparing...</p>';
    const f = await mfaEnroll();
    mfa.pending = f.id;
    const t = f.totp || {};
    box.innerHTML = `
      <ol class="mfa-steps">
        <li>Install an authenticator app, such as Google Authenticator, Microsoft Authenticator or Authy.</li>
        <li>On this phone, tap <a class="inline-link" href="${esc(t.uri || '#')}">Open in authenticator app</a>.
            Or choose "Enter a setup key" in the app and type this key:
            <b class="mfa-secret">${esc(t.secret || '')}</b></li>
        <li>Type the 6-digit code the app shows, then tap Turn on.</li>
      </ol>
      ${t.qr_code ? `<img class="mfa-qr" src="${esc(t.qr_code)}" alt="QR code for scanning from another device">` : ''}
      <form id="mfaConfirm" class="mfa-form" novalidate>
        <input type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="123456" aria-label="6-digit code">
        <button type="submit">Turn on</button>
      </form>`;
  }

  // ----- storage helpers -----
  async function signedUrl(bucket, path, seconds) {
    const r = await api(`/storage/v1/object/sign/${bucket}/${path}`, {
      method: 'POST',
      body: JSON.stringify({ expiresIn: seconds })
    });
    if (!r || !String(r.signedURL).startsWith('/object/sign/')) return null;
    return SUPABASE_URL + '/storage/v1' + r.signedURL;
  }

  async function fetchBlob(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('download ' + res.status);
    return res.blob();
  }

  async function uploadPublic(path, body, mime) {
    const t = await token();
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${PUBLIC_BUCKET}/${path}`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + t, 'Content-Type': mime, 'x-upsert': 'false' },
      body
    });
    if (!res.ok) {
      const tx = await res.text().catch(() => '');
      if (!/duplicate/i.test(tx)) throw new Error('upload ' + res.status);
    }
  }

  async function removePublic(paths) {
    const valid = paths.filter(p => PUB_IMG.test(p || '') || PUB_VID.test(p || ''));
    if (!valid.length) return;
    await api(`/storage/v1/object/${PUBLIC_BUCKET}`, { method: 'DELETE', body: JSON.stringify({ prefixes: valid }) });
  }

  // Copies a private file to the public folder (server copy, with a download and upload fallback)
  async function copyToPublic(srcBucket, srcPath, destPath) {
    try {
      await api('/storage/v1/object/copy', {
        method: 'POST',
        body: JSON.stringify({ bucketId: srcBucket, sourceKey: srcPath, destinationBucket: PUBLIC_BUCKET, destinationKey: destPath })
      });
      return;
    } catch (e) { /* fall back below */ }
    const url = await signedUrl(srcBucket, srcPath, 600);
    if (!url) throw new Error('missing source');
    const blob = await fetchBlob(url);
    await uploadPublic(destPath, blob, mimeFor(destPath));
  }

  // ----- actions -----
  async function showShots(card, s) {
    const box = card.querySelector('.adm-shots');
    box.innerHTML = '';
    const paths = [];
    if (COVER_PATH.test(s.cover_path || '')) paths.push(s.cover_path);
    (s.screenshot_paths || []).filter(x => SHOT_PATH.test(x)).forEach(p => paths.push(p));
    for (const p of paths) {
      try {
        const url = await signedUrl(BUCKET, p, 600);
        if (!url) continue;
        box.insertAdjacentHTML('beforeend',
          `<a href="${esc(url)}" target="_blank" rel="noopener"><img src="${esc(url)}" alt="Photo" loading="lazy"></a>`);
      } catch (e) { /* skip a missing file */ }
    }
    if (!box.children.length) showToast('These photos were never uploaded by the seller.');
  }

  async function showVideo(card, s) {
    const box = card.querySelector('.adm-video');
    try {
      const url = await signedUrl(VIDEO_BUCKET, s.video_path, 3600);
      if (!url) throw new Error('no url');
      box.innerHTML = `<video controls playsinline preload="metadata" src="${esc(url)}"></video>`;
    } catch (e) {
      showToast('The video was never uploaded by the seller.');
    }
  }

  // The approve panel: choose cover, gallery photos and video before publishing
  async function openApprove(card, s) {
    const panel = card.querySelector('.adm-approve');
    if (!panel.hidden) { panel.hidden = true; return; }
    panel.hidden = false;
    panel.innerHTML = '<p class="adm-text">Checking the seller\'s files...</p>';

    const items = [];
    if (COVER_PATH.test(s.cover_path || '')) items.push({ path: s.cover_path, kind: 'main', label: 'Main team screenshot' });
    (s.screenshot_paths || []).filter(p => SHOT_PATH.test(p)).forEach((p, i) =>
      items.push({ path: p, kind: 'shot', label: `Screenshot ${i + 1}` }));
    for (const it of items) {
      try { it.url = await signedUrl(BUCKET, it.path, 900); } catch (e) { it.url = null; }
    }

    const hasVideoPath = VIDEO_PATH.test(s.video_path || '');
    let videoOk = false;
    if (hasVideoPath) {
      try { videoOk = !!(await signedUrl(VIDEO_BUCKET, s.video_path, 60)); } catch (e) { videoOk = false; }
    }

    const firstOk = items.findIndex(it => it.url);
    const missingCount = items.filter(it => !it.url).length + (hasVideoPath && !videoOk ? 1 : 0);
    const group = 'cover-' + esc(s.id);

    panel.innerHTML = `
      <div class="ap-title">Choose what buyers will see</div>
      <div class="ap-help">Check each photo for passwords, emails, phone numbers or codes before you publish.</div>
      ${missingCount ? `<div class="form-alert">${missingCount} file(s) from this seller were never uploaded, so they are greyed out. You can still publish with what is available, or ask the seller to resubmit.</div>` : ''}
      ${items.length ? `<div class="ap-grid">${items.map((it, i) => `
        <div class="ap-item" data-path="${esc(it.path)}" data-kind="${it.kind}" ${it.url ? '' : 'data-missing="1"'}>
          ${it.url ? `<img src="${esc(it.url)}" alt="">` : '<div class="adm-text">File missing (never uploaded)</div>'}
          <strong>${esc(it.label)}</strong>
          <label><input type="radio" name="${group}" data-cover ${it.url ? '' : 'disabled'} ${i === firstOk ? 'checked' : ''}> Use as cover</label>
          <label><input type="checkbox" data-show ${it.url ? 'checked' : 'disabled'}> Also in gallery</label>
        </div>`).join('')}</div>` : '<p class="adm-text">This submission has no photos.</p>'}
      ${hasVideoPath
        ? (videoOk
          ? '<label class="ap-line"><input type="checkbox" data-pubvideo checked> Show the video to buyers</label>'
          : '<p class="adm-text">Video file missing (never uploaded).</p>')
        : ''}
      <div class="ap-custom">
        <span>Or use your own cover photo from your phone (replaces the cover above)</span>
        <input type="file" accept="image/*" data-customcover>
      </div>
      <div class="adm-actions">
        <button class="ok" data-act="publish">Publish listing</button>
        <button data-act="cancelapprove">Cancel</button>
      </div>`;
  }

  async function publish(card, s) {
    const panel = card.querySelector('.adm-approve');
    const items = [...panel.querySelectorAll('.ap-item:not([data-missing])')].map(el => ({
      path: el.dataset.path,
      kind: el.dataset.kind,
      cover: el.querySelector('[data-cover]').checked,
      show: el.querySelector('[data-show]').checked
    }));
    const custom = panel.querySelector('[data-customcover]').files[0] || null;
    const vidBox = panel.querySelector('[data-pubvideo]');
    const withVideo = !!(vidBox && vidBox.checked && VIDEO_PATH.test(s.video_path || ''));
    const coverItem = items.find(i => i.cover) || null;
    const gallery = items.filter(i => i !== coverItem && i.show);

    if (gallery.length > 5) { showToast('Choose at most 5 gallery photos.'); return; }
    if (custom && (!/^image\//.test(custom.type) || custom.size > 15 * 1024 * 1024)) {
      showToast('Your cover must be an image up to 15 MB.');
      return;
    }
    if (!custom && !coverItem && !confirm('No cover photo available. Publish without a cover?')) return;

    showToast('Publishing... please wait');
    const id = s.id;
    let coverPath = null;

    if (custom || coverItem) {
      let source = custom;
      if (!source) {
        const u = await signedUrl(BUCKET, coverItem.path, 600);
        if (!u) throw new Error('missing cover source');
        source = await fetchBlob(u);
      }
      const prepared = await coverBlob(source);
      await removePublic([`${id}/cover.jpg`]).catch(() => {});
      await uploadPublic(`${id}/cover.jpg`, prepared.blob, prepared.mime);
      coverPath = `${id}/cover.jpg`;
    }

    const shotPaths = [];
    for (const it of gallery) {
      const dest = it.kind === 'main' ? `${id}/main.jpg` : it.path;
      await copyToPublic(BUCKET, it.path, dest);
      shotPaths.push(dest);
    }

    let videoPath = null;
    if (withVideo) {
      await copyToPublic(VIDEO_BUCKET, s.video_path, s.video_path);
      videoPath = s.video_path;
    }

    await api('/rest/v1/listings', {
      method: 'POST',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify({
        listing_code: 'EFM-' + String(s.id).slice(0, 6).toUpperCase(),
        title: s.title, division: s.division,
        level: s.level ?? null, team_strength: s.team_strength ?? null,
        players: s.players, coins: s.coins, gp: s.gp, price: s.price,
        epic_cards: s.epic_cards, legendary_cards: s.legendary_cards,
        big_time_cards: s.big_time_cards, show_time_cards: s.show_time_cards,
        paid_cards: s.paid_cards,
        featured: false, status: 'available',
        tags: ['Konami ID'], highlights: [], notes: s.description,
        cover_path: coverPath, shot_paths: shotPaths, video_path: videoPath
      })
    });
    await api(`/rest/v1/submissions?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify({ status: 'approved' })
    });
    showToast('Published! Buyers can see it now.');
    await refresh();
  }

  async function handle(act, id, card) {
    const s = data.subs.find(x => x.id === id);
    const l = data.listings.find(x => x.id === id);
    const q = encodeURIComponent(id);
    const patch = (table, body) => api(`/rest/v1/${table}?id=eq.${q}`, {
      method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(body)
    });
    const remove = (table) => api(`/rest/v1/${table}?id=eq.${q}`, {
      method: 'DELETE', headers: { Prefer: 'return=minimal' }
    });

    if (act === 'video' && s) { await showVideo(card, s); return; }
    if (act === 'shots' && s) { await showShots(card, s); return; }
    if (act === 'approve' && s) { await openApprove(card, s); return; }
    if (act === 'cancelapprove') { card.querySelector('.adm-approve').hidden = true; return; }
    if (act === 'publish' && s) { await publish(card, s); return; }

    if (act === 'reject' && s) {
      const note = prompt('Reason (optional, only you can see it):', '');
      if (note === null) return;
      await patch('submissions', { status: 'rejected', admin_note: note.trim().slice(0, 200) || null });
      showToast('Rejected');
      await refresh();
      return;
    }

    if (act === 'delsub' && s) {
      if (!confirm('Delete this submission, its video and photos? This cannot be undone.')) return;
      const paths = (s.screenshot_paths || []).filter(p => SHOT_PATH.test(p));
      if (COVER_PATH.test(s.cover_path || '')) paths.push(s.cover_path);
      if (paths.length) {
        await api(`/storage/v1/object/${BUCKET}`, { method: 'DELETE', body: JSON.stringify({ prefixes: paths }) });
      }
      if (VIDEO_PATH.test(s.video_path || '')) {
        await api(`/storage/v1/object/${VIDEO_BUCKET}`, { method: 'DELETE', body: JSON.stringify({ prefixes: [s.video_path] }) });
      }
      await remove('submissions');
      showToast('Deleted');
      await refresh();
      return;
    }

    if (act === 'feature' && l) {
      await patch('listings', { featured: !l.featured });
      await refresh();
      return;
    }

    if (act === 'price' && l) {
      const v = prompt('New price in ₹ (100 to 1000000):', l.price);
      if (v === null) return;
      const n = parseInt(v, 10);
      if (!(n >= 100 && n <= 1000000)) { showToast('Enter ₹100 to ₹10,00,000'); return; }
      await patch('listings', { price: n });
      await refresh();
      return;
    }

    if (act === 'title' && l) {
      const v = prompt('New title (5 to 60 characters):', l.title);
      if (v === null) return;
      const t = v.trim();
      if (t.length < 5 || t.length > 60) { showToast('Title must be 5 to 60 characters'); return; }
      await patch('listings', { title: t });
      await refresh();
      return;
    }

    if (act === 'dellist' && l) {
      if (!confirm(`Delete listing "${l.title}" and its public photos and video? This cannot be undone.`)) return;
      await removePublic([l.cover_path, ...(l.shot_paths || []), l.video_path]).catch(() => {});
      await remove('listings');
      showToast('Listing deleted');
      await refresh();
    }
  }

  async function run(btn, fn) {
    if (btn) btn.disabled = true;
    try { await fn(); }
    catch (err) {
      console.warn(err);
      showToast(`Something went wrong (${String((err && err.message) || 'error').slice(0, 60)})`);
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  // ----- events -----
  view.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab],[data-act]');
    if (!t || t.tagName === 'SELECT') return;
    if (t.dataset.tab) { tab = t.dataset.tab; renderDash(); return; }
    const act = t.dataset.act;
    if (act === 'logout') { signOut(); return; }
    if (act === 'refresh' || act === 'retry') { run(t, refresh); return; }
    if (act === 'mfasetup') { run(t, setupMfa); return; }
    const card = t.closest('[data-id]');
    if (!card) return;
    run(t, () => handle(act, card.dataset.id, card));
  });

  view.addEventListener('change', (e) => {
    const sel = e.target.closest('select[data-act="status"]');
    if (!sel) return;
    const id = sel.closest('[data-id]').dataset.id;
    run(sel, async () => {
      await api(`/rest/v1/listings?id=eq.${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { Prefer: 'return=minimal' },
        body: JSON.stringify({ status: sel.value })
      });
      await refresh();
    });
  });

  view.addEventListener('submit', async (e) => {
    const formId = e.target.id;

    // 1. password sign-in
    if (formId === 'admLogin') {
      e.preventDefault();
      const email = $('#admEmail').value.trim();
      const pass = $('#admPass').value;
      const err = $('#admErr');
      const btn = e.target.querySelector('button[type="submit"]');
      if (!email || !pass) { err.textContent = 'Enter your email and password.'; return; }

      btn.disabled = true;
      err.textContent = '';
      try {
        const j = await authCall('token?grant_type=password', { email, password: pass });
        saveSession(toSession(j, email));
        afterSignIn();
      } catch (ex) {
        saveSession(null);
        renderLogin('Sign-in failed. Check your details.');
      }
      return;
    }

    // 2. the 6-digit code at sign-in
    if (formId === 'admMfa') {
      e.preventDefault();
      const code = $('#admCode').value.replace(/\D/g, '');
      const btn = e.target.querySelector('button[type="submit"]');
      if (code.length !== 6) { $('#admErr').textContent = 'Enter the 6-digit code.'; return; }
      btn.disabled = true;
      try {
        await mfaVerify(mfa.factorId, code);
        afterSignIn();
      } catch (ex) {
        renderMfaLogin(mfa.factorId, 'That code did not work. Wait for the next code and try again.');
      }
      return;
    }

    // 3. turning two-step on from the dashboard
    if (formId === 'mfaConfirm') {
      e.preventDefault();
      const code = e.target.querySelector('input').value.replace(/\D/g, '');
      if (code.length !== 6) { showToast('Enter the 6-digit code from your app.'); return; }
      run(e.target.querySelector('button'), async () => {
        await mfaVerify(mfa.pending, code);
        mfa.factorId = mfa.pending;
        mfa.pending = null;
        showToast('Two-step login is now ON');
        await refresh();
      });
    }
  });

  // ----- routing (#admin) -----
  function sync() {
    const on = location.hash === '#admin';
    document.body.classList.toggle('in-admin', on);
    view.hidden = !on;
    if (on) {
      mainEl.hidden = true;
      if (!started) {
        started = true;
        session = readSession();
        if (session) afterSignIn(); else renderLogin();
      }
    } else {
      started = false;
      if (!detailOpen) {
        mainEl.hidden = false;
        const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
      }
    }
  }
  window.addEventListener('hashchange', sync);
  sync();
})();
  

// ===== STAGE 9: LEGAL PAGES =====
(function () {
  const view = $('#legalView');
  if (!view) return;

  // Change these values here and every page updates.
  const C = {
    updated: '9 December 2026',
    refundHours: 24,
    reviewDays: 5,
    email: 'umarsarigat6@gmail.com',
    whatsapp: '+91 7600348392'
  };
  const NAME = "ef'umar eFootball Market";
  const CONTACT = `You can reach us on WhatsApp at ${C.whatsapp} or by email at ${C.email}.`;

  const DOCS = {
    terms: {
      label: 'Terms and Conditions',
      pre: 'Terms &',
      grad: 'Conditions',
      intro: `Welcome to ${NAME}. By using this website, submitting an account or contacting us, you agree to these terms. If you do not agree, please do not use the website.`,
      sections: [
        { h: '1. About us', p: [
          `${NAME} is run by ef'umar in India. The website lets people browse eFootball accounts for sale and submit their own accounts for review. We act as a listing and contact service.`,
          `We are not Konami and we are not connected with Konami in any way.`
        ] },
        { h: '2. Who can use this website', ul: [
          'You must be 18 years or older.',
          'You must give true and accurate information.',
          'You must follow all laws that apply to you.'
        ] },
        { h: '3. Accepted accounts', p: [
          'We accept Konami ID accounts only. We do not accept or list Google accounts, Google Play accounts or Apple Game Center accounts.',
          'This website never asks for, collects or stores passwords, OTPs or recovery codes. Never type them into any form here or post them publicly. Any handover of account access is arranged on WhatsApp with us after the deal is agreed, and is done at your own risk.'
        ] },
        { h: '4. If you are selling', ul: [
          'Only submit accounts that you truly own and have the right to sell.',
          'Team strength, card counts, players, coins, GP, division and price must be true.',
          'You must upload a main team screenshot and a short video of the account, and they must match the details you submit.',
          'After approval, your video and photos may be shown to buyers on your listing. Make sure they do not show any password, email, phone number or code.',
          'Stolen, hacked, shared or disputed accounts are not allowed.',
          'Submitting an account is not a promise that we will list it. We may approve, reject, edit or remove any listing at any time.',
          'Buyers pay us. How and when you are paid will be agreed with you on WhatsApp before the sale.',
          'We may contact you on the WhatsApp number you gave us.'
        ] },
        { h: '5. If you are buying', ul: [
          'Listings come from sellers. We review them but cannot guarantee that every detail is correct.',
          'Confirm every detail on WhatsApp and pay only when you are satisfied.',
          `You pay ${NAME}, not the seller. Never pay a seller or anyone else directly.`,
          `Pay only using details sent from our official WhatsApp number (${C.whatsapp}). Be careful with anyone else who asks for money.`
        ] },
        { h: '6. Prices and payments', p: [
          'Prices are in Indian Rupees (₹). A price can change before you pay.',
          `Payment is made to ${NAME} using the details we send you on WhatsApp. We confirm on WhatsApp when we receive it, and the account is handed over after that.`,
          'Listings marked Demo are examples only and cannot be bought.'
        ] },
        { h: '7. Game publisher rules', p: [
          'Game publishers such as Konami have their own terms, and these may limit or forbid transferring or selling accounts. You are responsible for reading and accepting those rules.',
          'A publisher can suspend, ban or change an account at any time. We are not responsible for this.'
        ] },
        { h: '8. What is not allowed', ul: [
          'Fraud, fake listings or pretending to be someone else.',
          'Spam, abuse or harassment.',
          'Trying to break, overload or enter parts of the website you are not allowed to use.',
          'Posting passwords, codes or other people\'s personal information.'
        ] },
        { h: '9. Names and content', p: [
          'eFootball and Konami names and logos belong to their owners and are used only to describe accounts. The design and content of this website belong to us.'
        ] },
        { h: '10. Limits of our responsibility', p: [
          'This website is provided as it is. As far as the law allows, we are not responsible for losses caused by banned or suspended accounts, the actions of buyers or sellers, mistakes in listings or website downtime.',
          'Nothing here limits any right you have under law that cannot be limited. Refunds are covered in our Refund Policy.'
        ] },
        { h: '11. Changes to these terms', p: [
          'We may update these terms. The date at the top shows the latest version. If you keep using the website after a change, you accept the new terms.'
        ] },
        { h: '12. Law and contact', p: [
          'These terms are governed by the laws of India.',
          CONTACT
        ] }
      ]
    },

    privacy: {
      label: 'Privacy Policy',
      pre: 'Privacy',
      grad: 'Policy',
      intro: `This policy explains what information ${NAME} collects, why we collect it and what choices you have. We try to collect only what we need.`,
      sections: [
        { h: '1. What we collect', ul: [
          'When you submit an account: your name, WhatsApp number, efootball username, division, team strength, number of players, card counts, coins, GP, price, description, a main team screenshot, a short video of the account and any extra screenshots you upload.',
          'Contact form: your name, topic and message are not saved on our servers. They open as a WhatsApp message that you send yourself.',
          'Technical data: like any website, your browser sends your IP address and device details to the services that host this website and our database.',
          'Staff sign-in: email address and sign-in session, for the admin team only.'
        ] },
        { h: '2. What we never collect', p: [
          'We never ask for or store passwords, OTPs, recovery codes, card details or bank details. Our database has no place to keep them. Please do not show them in your video or screenshots either.'
        ] },
        { h: '3. How we use your information', ul: [
          'To review and list accounts.',
          'To contact you about your submission or your questions.',
          'To prevent fraud and abuse.',
          'To follow the law.'
        ] },
        { h: '4. What is public', p: [
          'After approval, listing details appear publicly: title, division, team strength, card counts, players, coins, GP, price and notes.',
          'The admin may also publish your main team screenshot, selected screenshots and your video on the listing so buyers can see them. Files that are not chosen stay private.',
                    'Your name, WhatsApp number and eFootball username are never shown publicly.'
        ] },
        { h: '5. Who we share it with', p: [
          'We do not sell your information. We use service providers to run the website: Supabase for the database and file storage (Mumbai region), WhatsApp when you message us, and our website host. We may share information with authorities if the law requires it.'
        ] },
        { h: '6. Cookies and storage', p: [
          'We do not use advertising cookies or analytics at present. Staff sign-in uses temporary browser storage that clears when the tab is closed.',
          'This website loads fonts from Google Fonts, which may receive your IP address.'
        ] },
        { h: '7. How long we keep it', p: [
          'We keep submission information only as long as needed to review it, list it and handle any disputes. After that we delete or anonymise it. Published photos and videos are removed when the listing is deleted.'
        ] },
        { h: '8. Your choices', p: [
          `You can ask us to show, correct or delete the information you submitted, or to remove your photos and video from a listing. Please include your reference code. ${CONTACT}`
        ] },
        { h: '9. Security', p: [
          'We use database access rules, private file storage and a protected staff login. No system is completely safe, so please share only what is needed.'
        ] },
        { h: '10. Children', p: [
          'This website is not for anyone under 18.'
        ] },
        { h: '11. Changes to this policy', p: [
          'We may update this policy. The date at the top shows the latest version.'
        ] },
        { h: '12. Contact', p: [CONTACT] }
      ]
    },

    refund: {
      label: 'Refund Policy',
      pre: 'Refund',
      grad: 'Policy',
      intro: 'Please read this before you pay for any account. It explains when you can ask for a refund and how we handle it.',
      sections: [
        { h: '1. Before you pay', ul: [
          'Check every detail with us on WhatsApp.',
          'Look at the photos and video on the listing, and ask for more if you need them.',
          'Confirm the listing ID and the price.',
          `Pay only ${NAME}, using details sent from our official WhatsApp number (${C.whatsapp}). Never pay a seller or anyone else directly.`
        ] },
        { h: `2. When you can ask for a refund (within ${C.refundHours} hours)`, p: [
          `You can ask for a refund within ${C.refundHours} hours of receiving the account if:`
        ], ul: [
          'The account is clearly different from its listing, for example major players, division or team strength are missing or wrong.',
          'You cannot get access in the way agreed because of a problem on the seller\'s side.',
          'The account was already sold, or the seller did not own it.'
        ] },
        { h: '3. When refunds are not available', ul: [
          'You changed your mind.',
          'Konami or the game platform suspended, banned or restricted the account after handover.',
          'You shared the account with someone else or changed its details in a way that caused the problem.',
          `You reported the problem after ${C.refundHours} hours.`,
          'The account matches its listing.',
          'You paid a seller or any person other than us.'
        ] },
        { h: '4. How to ask for a refund', p: [
          `Message us on WhatsApp or by email within ${C.refundHours} hours. Please send:`
        ], ul: [
          'The listing ID.',
          'Proof of payment.',
          'A short description of the problem.',
          'Screenshots or a screen recording that show it.'
        ] },
        { h: '5. How we decide', p: [
          `We review each claim within ${C.reviewDays} working days. We may ask you for more information or speak to the seller. Our decision is based on the evidence.`
        ] },
        { h: '6. How refunds are paid', p: [
          'You pay us, so an approved refund comes from us. We send it back to the same payment method, or to a method we agree with you. The time it takes to reach you depends on your bank or payment app.'
        ] },
        { h: '7. Sellers', p: [
          'If a buyer\'s claim is valid, we may cancel or reduce the payout to the seller. We may also remove the seller\'s listings.'
        ] },
        { h: '8. False claims', p: [
          'Claims that are false or made in bad faith can be refused.'
        ] },
        { h: '9. Contact', p: [CONTACT] }
      ]
    },

    disclaimer: {
      label: 'Disclaimer',
      pre: '',
      grad: 'Disclaimer',
      intro: 'Please read this notice carefully. By using this website you accept it.',
      sections: [
        { h: '1. Not connected with Konami', p: [
          `${NAME} is an independent website. eFootball and Konami are trademarks of their owners. We are not affiliated with, endorsed by or sponsored by Konami.`
        ] },
        { h: '2. Listings', p: [
          'Listings are provided by sellers. We review them but do not guarantee that they are complete or correct. Account details can change as the game is updated.',
          'Listings marked Demo are examples only. They are not real accounts.'
        ] },
        { h: '3. Account risk', p: [
          'Game publishers can suspend, ban or limit accounts, especially when an account changes hands, and their terms may forbid account transfers. You use this website and buy or sell accounts at your own risk. We cannot guarantee that an account will stay active.'
        ] },
        { h: '4. No guarantees', p: [
          'We do not guarantee availability, prices or results. The website is provided as it is and may be unavailable at times.'
        ] },
        { h: '5. Scams', p: [
          `We will never ask you for a password, OTP or recovery code. Our only official contacts are ${C.whatsapp} and ${C.email}. Please report anything suspicious to us.`
        ] },
        { h: '6. Not advice', p: [
          'Nothing on this website is legal, financial or professional advice.'
        ] },
        { h: '7. Other websites', p: [
          'This website may link to other services such as WhatsApp. We are not responsible for them.'
        ] },
        { h: '8. Contact', p: [CONTACT] }
      ]
    }
  };

  function docHTML(key) {
    const d = DOCS[key];
    const body = d.sections.map(s => `
      <section class="legal-sec">
        <h2>${esc(s.h)}</h2>
        ${(s.p || []).map(t => `<p>${esc(t)}</p>`).join('')}
        ${s.ul ? `<ul>${s.ul.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      </section>`).join('');
    const others = Object.keys(DOCS)
      .filter(k => k !== key)
      .map(k => `<a href="#${k}">${esc(DOCS[k].label)}</a>`)
      .join('');

    return `
      <div class="detail-bar">
        <a href="#top" class="back-link">← Back to site</a>
      </div>
      <h1>${esc(d.pre)} <span class="grad">${esc(d.grad)}</span></h1>
      <p class="legal-date">Last updated: ${esc(C.updated)}</p>
      <p class="legal-intro">${esc(d.intro)}</p>
      ${body}
      <div class="legal-nav">${others}</div>`;
  }

  function sync() {
    const key = location.hash.slice(1);
    const on = Object.prototype.hasOwnProperty.call(DOCS, key);

    if (on) {
      view.innerHTML = docHTML(key);
      view.hidden = false;
      mainEl.hidden = true;
      document.title = `${DOCS[key].label} | ${NAME}`;
      window.scrollTo(0, 0);
    } else if (!view.hidden) {
      view.hidden = true;
      view.innerHTML = '';
      document.title = NAME;
      if (!detailOpen && location.hash !== '#admin') {
        mainEl.hidden = false;
        const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
      }
    }
  }

  window.addEventListener('hashchange', sync);
  sync();
})();
// ===== BACK TO TOP =====
(function () {
  const btn = $('#toTop');
  if (!btn) return;
  let ticking = false;
  function update() {
    btn.classList.toggle('show', window.scrollY > 700);
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();
// ===== SELL FORM PROGRESS =====
(function () {
  const form = $('#sellForm');
  if (!form) return;

  const GROUPS = [
    { name: 'About you', ids: ['fLogin', 'fName', 'fPhone', 'fUsername'] },
    { name: 'Your account', ids: ['fDivision', 'fStrength', 'fPlayers', 'fPrice', 'fCoins', 'fGp'] },
    { name: 'Cards in your squad', ids: ['fEpic', 'fLegendary', 'fBigTime', 'fShowTime', 'fPaid'] },
    { name: 'Description and proof', ids: ['fDesc', 'fMain', 'fVideo', 'cOwn', 'cSafe', 'cMedia', 'cTerms'] }
  ].map(g => ({ name: g.name, els: g.ids.map(id => document.getElementById(id)).filter(Boolean) }));
  const all = GROUPS.flatMap(g => g.els);

  const bar = document.createElement('div');
  bar.className = 'form-progress';
  bar.innerHTML = '<div class="fp-text"><span></span><span></span></div><div class="fp-bar"><i></i></div>';
  form.parentNode.insertBefore(bar, form);

  const [stepEl, countEl] = bar.querySelectorAll('.fp-text span');
  const fill = bar.querySelector('i');
  const isDone = (el) => el.type === 'checkbox' ? el.checked
    : el.type === 'file' ? el.files.length > 0
    : el.value.trim() !== '';

  function update() {
    bar.hidden = form.hidden;
    const done = all.filter(isDone).length;
    const idx = GROUPS.findIndex(g => g.els.some(el => !isDone(el)));
    stepEl.textContent = idx === -1
      ? 'All set. Ready to submit.'
      : `Step ${idx + 1} of ${GROUPS.length}: ${GROUPS[idx].name}`;
    countEl.textContent = `${done} of ${all.length} done`;
    fill.style.width = `${Math.round((done / all.length) * 100)}%`;
  }

  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('reset', () => setTimeout(update, 0));
  new MutationObserver(update).observe(form, { attributes: true, attributeFilter: ['hidden'] });
  setTimeout(update, 0);
})();