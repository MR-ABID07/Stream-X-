const baseApps = window.STREAM_APPS || [];
let apps = [...baseApps];
const grid = document.getElementById('app-grid');
const search = document.getElementById('search');
const filters = document.getElementById('filters');
const count = document.getElementById('result-count');
const empty = document.getElementById('empty-state');
let activeFilter = 'All';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function applyUpdateFile(catalogueData, updateData) {
  const catalogue = Array.isArray(catalogueData?.apps) ? catalogueData.apps : baseApps;
  const updates = updateData?.updates || {};
  apps = catalogue.map(app => ({ ...app, ...(updates[app.id] || {}) }));
}

async function loadCatalogue() {
  try {
    const [catalogueResponse, updateResponse] = await Promise.all([
      fetch('APP-MANAGER/apps.json', { cache: 'no-store' }),
      fetch('APP-UPDATE/updates.json', { cache: 'no-store' })
    ]);
    if (!catalogueResponse.ok) throw new Error(`Catalogue HTTP ${catalogueResponse.status}`);
    if (!updateResponse.ok) throw new Error(`Updates HTTP ${updateResponse.status}`);
    const [catalogueData, updateData] = await Promise.all([
      catalogueResponse.json(), updateResponse.json()
    ]);
    applyUpdateFile(catalogueData, updateData);
  } catch (error) {
    // Local file:// previews cannot fetch JSON. The built-in catalogue still works.
    console.info('Using built-in catalogue. JSON files load when hosted on GitHub Pages or a local web server.', error);
    apps = [...baseApps];
  }
}

function logoMarkup(app) {
  return app.logo
    ? `<img src="${esc(app.logo)}" alt="${esc(app.name)} logo" loading="lazy">`
    : `<span class="logo-fallback">${esc(app.initial || app.name.slice(0,1))}</span>`;
}

function card(app) {
  return `<article class="app-card reveal" data-id="${esc(app.id)}"><button class="card-hit" data-open="${esc(app.id)}" aria-label="View ${esc(app.name)} details"><div class="card-top"><span class="rank">#${String(app.rank).padStart(2,'0')}</span><span class="card-arrow">↗</span></div><div class="app-logo">${logoMarkup(app)}</div><div class="app-card-body"><div class="app-categories">${(app.categories || []).slice(0,3).map(c=>`<span>${esc(c)}</span>`).join('')}</div><h3>${esc(app.name)}</h3><p>${esc(app.tagline)}</p><div class="card-bottom"><span>Version ${esc(app.version)}</span><span class="view-label">View details ↗</span></div></div></button></article>`;
}

function updateCounts() {
  const allButton = filters?.querySelector('[data-filter="All"]');
  if (allButton) allButton.innerHTML = `All apps <span>${String(apps.length).padStart(2,'0')}</span>`;
  const heading = document.querySelector('.collection-top h2');
  if (heading) heading.innerHTML = `Applications <span id="result-count">${String(apps.length).padStart(2,'0')}</span>`;
}

function render() {
  const q = (search?.value || '').trim().toLowerCase();
  const shown = apps.filter(a => (activeFilter === 'All' || (a.categories || []).includes(activeFilter)) && (!q || [a.name,a.tagline,a.description,...(a.features || [])].join(' ').toLowerCase().includes(q))).sort((a,b)=>(Number(a.rank)||999)-(Number(b.rank)||999));
  grid.innerHTML = shown.map(card).join('');
  const resultCount = document.getElementById('result-count');
  if (resultCount) resultCount.textContent = String(shown.length).padStart(2,'0');
  empty.hidden = shown.length !== 0;
  grid.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openModal(b.dataset.open)));
}

function openModal(id) {
  const app = apps.find(a => a.id === id);
  if (!app) return;
  const logo = app.logo ? `<img src="${esc(app.logo)}" alt="${esc(app.name)} logo">` : `<span class="logo-fallback">${esc(app.initial || app.name[0])}</span>`;
  const features = Array.isArray(app.features) ? app.features : [];
  const website = app.website || '#';
  document.getElementById('modal-content').innerHTML = `<div class="modal-head"><div class="modal-logo">${logo}</div><div><div class="featured-label">RANK #${String(app.rank).padStart(2,'0')} · VERSION ${esc(app.version)}</div><h2 id="modal-title">${esc(app.name)}</h2><p>${esc(app.tagline)}</p></div></div><p class="modal-description">${esc(app.description)}</p><div class="modal-tags">${(app.categories || []).map(c=>`<span>${esc(c)}</span>`).join('')}</div><h3 class="feature-heading">Features</h3><ul class="feature-list">${features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul><p class="modal-note">${esc(app.notes || '')}</p><div class="modal-actions">${app.download ? `<a class="primary-btn" href="${esc(app.download)}" target="_blank" rel="noopener">Download APK ↗</a>` : `<a class="primary-btn" href="${esc(website)}" target="_blank" rel="noopener">Visit official site ↗</a>`}<a class="secondary-btn" href="${esc(website)}" target="_blank" rel="noopener">Official website ↗</a></div><p class="source-note">Information source: ${esc(app.source || 'Collection listing')}</p>`;
  const back = document.getElementById('modal-backdrop');
  back.hidden = false;
  document.body.classList.add('modal-open');
  document.getElementById('modal-close').focus();
}

function closeModal() {
  document.getElementById('modal-backdrop').hidden = true;
  document.body.classList.remove('modal-open');
}

async function initCatalogue() {
  if (!grid) return;
  await loadCatalogue();
  updateCounts();
  render();
  search.addEventListener('input', render);
  filters.querySelectorAll('.filter').forEach(b => b.addEventListener('click', () => {
    filters.querySelector('.active')?.classList.remove('active');
    b.classList.add('active');
    activeFilter = b.dataset.filter;
    render();
  }));
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-backdrop').addEventListener('click', e => { if (e.target.id === 'modal-backdrop') closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  const params = new URLSearchParams(location.search);
  if (params.has('app')) openModal(params.get('app'));
}

initCatalogue();
