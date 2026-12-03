// Airport / city autocomplete for the From and To fields.
import { AIRPORTS_DB } from '@/lib/airports';

export function initAirportSearch() {
  // ===== AIRPORTS / DESTINATIONS DATABASE =====
  // Uses comprehensive AIRPORTS_DB from airports.js (200+ commercial airports)
  const DESTINATIONS = (typeof AIRPORTS_DB !== 'undefined') ? AIRPORTS_DB : [
    { name: 'Mumbai', code: 'BOM', flag: '🇮🇳', country: 'India', keywords: ['bombay', 'mumbai'] },
    { name: 'Delhi', code: 'DEL', flag: '🇮🇳', country: 'India', keywords: ['delhi', 'new delhi'] },
    { name: 'Dubai', code: 'DXB', flag: '🇦🇪', country: 'UAE', keywords: ['dubai', 'uae'] },
    { name: 'London', code: 'LHR', flag: '🇬🇧', country: 'UK', keywords: ['london', 'heathrow'] },
    { name: 'Singapore', code: 'SIN', flag: '🇸🇬', country: 'Singapore', keywords: ['singapore'] },
    { name: 'New York', code: 'JFK', flag: '🇺🇸', country: 'USA', keywords: ['new york', 'jfk'] },
  ];
  const MOOD_MAP = {
    'peaceful': ['Maldives', 'Bali', 'Zurich', 'Colombo', 'Phuket'],
    'relaxing': ['Maldives', 'Bali', 'Phuket', 'Santorini', 'Colombo'],
    'adventure': ['New York', 'Tokyo', 'Sydney', 'Istanbul', 'Bangkok'],
    'romantic': ['Paris', 'Santorini', 'Maldives', 'Bali', 'Rome'],
    'luxury': ['Dubai', 'Maldives', 'Singapore', 'London', 'Paris'],
    'beach': ['Maldives', 'Bali', 'Phuket', 'Santorini', 'Sydney'],
    'culture': ['Rome', 'Tokyo', 'Istanbul', 'London', 'Paris'],
    'nature': ['Zurich', 'Bali', 'Colombo', 'Santorini', 'Phuket'],
    'honeymoon': ['Maldives', 'Bali', 'Santorini', 'Paris', 'Phuket'],
    'shopping': ['Dubai', 'Singapore', 'Hong Kong', 'London', 'Bangkok'],
    'historic': ['Rome', 'Istanbul', 'London', 'Paris', 'Delhi'],
    'spiritual': ['Bali', 'Delhi', 'Istanbul', 'Colombo', 'Bangkok'],
    'nightlife': ['Dubai', 'Bangkok', 'New York', 'London', 'Los Angeles'],
    'scenic': ['Zurich', 'Santorini', 'Bali', 'Colombo', 'Sydney'],
    'family': ['Singapore', 'Dubai', 'London', 'Sydney', 'Bangkok'],
    'mountains': ['Zurich', 'Colombo', 'Bali'],
    'island': ['Maldives', 'Bali', 'Phuket', 'Santorini'],
  };

  function searchDestinations(query) {
    const q = query.toLowerCase().trim();
    if (q.length < 2) return { results: [], type: 'empty' };
    // Check if gibberish: no vowels or too many consecutive consonants
    if (/^[^aeiou\s]{4,}$/i.test(q) || /[^a-zA-Z\s.,'-]/.test(q) && q.length > 3) {
      return { results: [], type: 'invalid' };
    }
    // Check mood keywords first
    for (const [mood, cities] of Object.entries(MOOD_MAP)) {
      if (q.includes(mood)) {
        const res = cities.map(c => DESTINATIONS.find(d => d.name === c)).filter(Boolean);
        return { results: res, type: 'mood', mood };
      }
    }
    // Direct match
    const direct = DESTINATIONS.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.code.toLowerCase().includes(q) ||
      d.country.toLowerCase().includes(q) ||
      d.keywords.some(k => k.includes(q))
    );
    if (direct.length > 0) return { results: direct.slice(0, 10), type: 'match' };
    // Nothing found - check if it's a real word but not a destination
    if (/^[a-zA-Z\s]{2,}$/.test(q)) {
      return { results: [], type: 'no_dest' };
    }
    return { results: [], type: 'invalid' };
  }

  function renderDropdown(ddEl, results) {
    ddEl.innerHTML = '';
    if (results.type === 'invalid') {
      ddEl.innerHTML = '<div class="sv-dd-err"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px" aria-hidden="true"><path d="M12 3 2 20h20Z"/><path d="M12 10v4M12 17h.01"/></svg>Please enter a valid city, airport, or travel preference</div>';
      ddEl.classList.add('open');
      return;
    }
    if (results.type === 'no_dest') {
      ddEl.innerHTML = '<div class="sv-dd-err">No destinations found. Try "peaceful", "beach", or a city name</div>';
      ddEl.classList.add('open');
      return;
    }
    if (results.results.length === 0) { ddEl.classList.remove('open'); return; }
    if (results.type === 'mood') {
      ddEl.innerHTML += `<div class="sv-dd-suggest">Suggested for "${results.mood}" travel</div>`;
    }
    results.results.forEach(d => {
      const item = document.createElement('div');
      item.className = 'sv-dd-item';
      item.innerHTML = `<span class="dd-flag">${d.flag}</span><span>${d.name}, ${d.country}</span><span class="dd-code">${d.code}</span>`;
      item.addEventListener('click', () => {
        const parentGroup = ddEl.closest('.p-form-group');
        const inp = parentGroup ? parentGroup.querySelector('input') : ddEl.previousElementSibling;
        if (inp) inp.value = `${d.name} (${d.code})`;
        ddEl.classList.remove('open');
      });
      ddEl.appendChild(item);
    });
    ddEl.classList.add('open');
  }

  // Bind smart search to From & To
  ['pf-from', 'pf-to', 'pmb-from', 'pmb-to'].forEach(id => {
    const inp = document.getElementById(id);
    const ddId = id === 'pf-from' ? 'dd-from'
      : id === 'pf-to' ? 'dd-to'
        : id === 'pmb-from' ? 'pmb-dd-from'
          : 'pmb-dd-to';
    const dd = document.getElementById(ddId);
    if (!inp || !dd) return;

    let debounce;
    inp.addEventListener('input', () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => renderDropdown(dd, searchDestinations(inp.value)), 200);
    });
    inp.addEventListener('focus', () => {
      if (inp.value.length >= 2) renderDropdown(dd, searchDestinations(inp.value));
    });
    document.addEventListener('click', e => {
      if (!inp.contains(e.target) && !dd.contains(e.target)) dd.classList.remove('open');
    });

    // Make dropdown items fill the correct input on click
    dd.addEventListener('click', e => {
      const item = e.target.closest('.sv-dd-item');
      if (!item) return;
      const city = item.querySelector('span:nth-child(2)')?.textContent || '';
      const code = item.querySelector('.dd-code')?.textContent || '';
      inp.value = `${city.split(',')[0].trim()} (${code})`;
      dd.classList.remove('open');
    });
  });
}
