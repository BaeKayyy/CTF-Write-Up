let allCharacters = [];
let filteredCharacters = [];
let activeVillage = null;
let activeNature = null;
let currentIndex = -1;
let clockTimer = null;
let jutsuDebounce = null;

const carousel = document.getElementById('roster-grid');
const emptyState = document.getElementById('empty-state');
const searchInput = document.getElementById('search-input');
const jutsuInput = document.getElementById('jutsu-input');
const villageChips = document.getElementById('village-chips');
const natureChips = document.getElementById('nature-chips');
const dialog = document.getElementById('char-dialog');
const carouselPrev = document.getElementById('carousel-prev');
const carouselNext = document.getElementById('carousel-next');
const detailPrev = document.getElementById('detail-prev');
const detailNext = document.getElementById('detail-next');
const bioToggle = document.getElementById('detail-bio-toggle');
const bioPanel = document.getElementById('detail-bio-panel');
const detailClock = document.getElementById('detail-clock');

function renderChips(container, values, active, onSelect) {
  container.innerHTML = values
    .map((value) => `<button class="chip ${value === active ? 'active' : ''}" data-value="${value}">${value}</button>`)
    .join('');
  container.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => onSelect(chip.dataset.value));
  });
}

function cardMarkup(c, i) {
  const village = villageStyle(c.village);
  const rank = rankStyle(c.rank);
  return `
    <button class="char-card" data-id="${c.id}">
      <div class="card-frame">
        <span class="card-tab v-${village.slug}">${c.village}</span>
        <span class="card-rank ${rank.elite ? 'elite' : ''}">${c.rank}</span>
        <div class="card-body">
          <div class="card-photo" style="background:${avatarColor(c.name)}">${c.name.charAt(0)}</div>
          <div class="card-name">${c.name}</div>
          <div class="card-meta">${c.clan} Clan</div>
          <div class="tag-row">
            ${c.chakraNatures.map((n) => `<span class="tag">${n}</span>`).join('')}
          </div>
        </div>
        <div class="card-index">
          <span>No. ${recordNumber(i)}</span>
          <span>${c.status}</span>
        </div>
      </div>
    </button>`;
}

function renderGrid(characters) {
  if (characters.length === 0) {
    carousel.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  }
  emptyState.style.display = 'none';
  carousel.innerHTML = characters.map(cardMarkup).join('');

  carousel.querySelectorAll('.char-card').forEach((card) => {
    card.addEventListener('click', () => openDetail(card.dataset.id));
  });

  updateActiveCard();
}

function updateActiveCard() {
  const cards = [...carousel.querySelectorAll('.char-card')];
  if (!cards.length) return;
  const center = carousel.scrollLeft + carousel.clientWidth / 2;
  let closest = cards[0];
  let closestDist = Infinity;
  cards.forEach((card) => {
    const dist = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
    if (dist < closestDist) {
      closestDist = dist;
      closest = card;
    }
  });
  cards.forEach((card) => card.classList.toggle('is-active', card === closest));
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  filteredCharacters = allCharacters.filter((c) => {
    const matchesQuery = !query || c.name.toLowerCase().includes(query);
    const matchesVillage = !activeVillage || c.village === activeVillage;
    const matchesNature = !activeNature || c.chakraNatures.includes(activeNature);
    return matchesQuery && matchesVillage && matchesNature;
  });
  renderGrid(filteredCharacters);
}

async function applyJutsuFilter(jutsu) {
  const query = searchInput.value.trim().toLowerCase();
  const res = await fetch('/api/characters/filter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jutsu, village: activeVillage || undefined })
  });
  const results = await res.json();
  filteredCharacters = results.filter((c) => {
    const matchesQuery = !query || c.name.toLowerCase().includes(query);
    const matchesNature = !activeNature || c.chakraNatures.includes(activeNature);
    return matchesQuery && matchesNature;
  });
  renderGrid(filteredCharacters);
}

function populateDetail(character) {
  const village = villageStyle(character.village);
  dialog.className = `char-dialog v-${village.slug}`;
  document.getElementById('dialog-avatar').style.background = avatarColor(character.name);
  document.getElementById('dialog-avatar').textContent = character.name.charAt(0);
  document.getElementById('dialog-name').textContent = character.name;
  document.getElementById('dialog-meta').innerHTML = `
    <span>${character.village}</span>
    <span>${character.clan} Clan</span>
    <span>${character.rank}</span>
    <span>${character.status}</span>`;
  document.getElementById('dialog-bio').textContent = character.bio;
  document.getElementById('dialog-natures').innerHTML = character.chakraNatures.length
    ? character.chakraNatures.map((n) => `<span class="tag">${n}</span>`).join('')
    : '<span class="tag">None recorded</span>';
  document.getElementById('dialog-jutsu').innerHTML = character.jutsu
    .map((j) => `<span class="tag">${j}</span>`)
    .join('');
  bioPanel.classList.remove('is-open');
  bioToggle.classList.remove('is-open');
}

function openDetailAt(index) {
  if (!filteredCharacters.length) return;
  currentIndex = (index + filteredCharacters.length) % filteredCharacters.length;
  populateDetail(filteredCharacters[currentIndex]);
}

function openDetail(id) {
  const index = filteredCharacters.findIndex((c) => c.id === id);
  if (index === -1) return;
  openDetailAt(index);
  if (!dialog.open) dialog.showModal();
  clockTimer = startClock(detailClock);
}

function closeDetail() {
  dialog.close();
  if (clockTimer) clearInterval(clockTimer);
}

document.getElementById('dialog-close').addEventListener('click', closeDetail);
dialog.addEventListener('close', () => {
  if (clockTimer) clearInterval(clockTimer);
});
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) closeDetail();
});

detailPrev.addEventListener('click', () => openDetailAt(currentIndex - 1));
detailNext.addEventListener('click', () => openDetailAt(currentIndex + 1));

bioToggle.addEventListener('click', () => {
  bioPanel.classList.toggle('is-open');
  bioToggle.classList.toggle('is-open');
});

carouselPrev.addEventListener('click', () => {
  const card = carousel.querySelector('.char-card');
  const step = card ? card.offsetWidth + 16 : 260;
  carousel.scrollBy({ left: -step, behavior: 'smooth' });
});

carouselNext.addEventListener('click', () => {
  const card = carousel.querySelector('.char-card');
  const step = card ? card.offsetWidth + 16 : 260;
  carousel.scrollBy({ left: step, behavior: 'smooth' });
});

carousel.addEventListener('scroll', () => {
  window.requestAnimationFrame(updateActiveCard);
}, { passive: true });

window.addEventListener('keydown', (event) => {
  if (event.target === searchInput) return;
  if (dialog.open) {
    if (event.key === 'ArrowLeft') detailPrev.click();
    if (event.key === 'ArrowRight') detailNext.click();
    return;
  }
  if (event.key === 'ArrowLeft') carouselPrev.click();
  if (event.key === 'ArrowRight') carouselNext.click();
});

function runFilters() {
  const jutsu = jutsuInput.value.trim();
  if (jutsu) {
    applyJutsuFilter(jutsu);
  } else {
    applyFilters();
  }
}

searchInput.addEventListener('input', runFilters);
jutsuInput.addEventListener('input', () => {
  clearTimeout(jutsuDebounce);
  jutsuDebounce = setTimeout(runFilters, 250);
});

let villageList = [];
let natureList = [];

function renderAllChips() {
  renderChips(villageChips, villageList, activeVillage, (value) => {
    activeVillage = activeVillage === value ? null : value;
    renderAllChips();
    runFilters();
  });
  renderChips(natureChips, natureList, activeNature, (value) => {
    activeNature = activeNature === value ? null : value;
    renderAllChips();
    runFilters();
  });
}

async function init() {
  const res = await fetch('/api/characters');
  allCharacters = await res.json();

  villageList = [...new Set(allCharacters.map((c) => c.village))].sort();
  natureList = [...new Set(allCharacters.flatMap((c) => c.chakraNatures))].sort();

  renderAllChips();
  applyFilters();
  showGuideTip('shinobi-archive-roster-tip', 'Click a shinobi card to open their full dossier.');
}

init();
