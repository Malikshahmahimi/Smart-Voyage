// "Book now" on the Business search forms (desktop and mobile): opens the booking checkout (/book)
// with the route, dates, cabin and travellers already filled in.

const val = id => (document.getElementById(id)?.value || '').trim();
const num = id => (document.getElementById(id)?.textContent || '').trim();
const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };

/** "20 Dec 2026" (the date picker's format) → "2026-12-20" */
function toISO(s) {
  const m = /^(\d{1,2})\s+([A-Za-z]{3})[A-Za-z]*\s+(\d{4})$/.exec(s || '');
  if (!m || !MONTHS[m[2].toLowerCase()]) return '';
  return `${m[3]}-${String(MONTHS[m[2].toLowerCase()]).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
}

function goToCheckout(p) {
  const trip = val(`${p}-trip-type`);
  const params = new URLSearchParams();
  const add = (k, v) => { if (v) params.set(k, v); };
  add('from', val(`${p}-from`));
  add('to', val(`${p}-to`));
  add('depart', toISO(val(`${p}-depart`)));
  add('return', toISO(val(`${p}-return`)));
  add('trip', trip === 'One-Way' ? 'One Way' : trip === 'Multi-City' ? 'Multi-City' : 'Round Trip');
  add('cabin', val(`${p}-class`) || 'Business');
  const pre = p === 'pmb' ? 'pmb-count-' : 'count-';
  add('adults', num(pre + 'adults'));
  add('children', num(pre + 'children'));
  add('infants', num(pre + 'infants'));
  window.location.href = '/book?' + params.toString();
}

export function initQuoteRequest() {
  document.getElementById('search-flight-btn')?.addEventListener('click', e => { e.preventDefault(); goToCheckout('pf'); });
  document.getElementById('pmb-search-btn')?.addEventListener('click', e => { e.preventDefault(); goToCheckout('pmb'); });
}
