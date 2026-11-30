document.addEventListener('DOMContentLoaded', () => {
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
      ddEl.innerHTML = '<div class="sv-dd-err">⚠ Please enter a valid city, airport, or travel preference</div>';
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
      ddEl.innerHTML += `<div class="sv-dd-suggest">✨ Suggested for "${results.mood}" travel</div>`;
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


  // ===== FLATPICKR CUSTOM CALENDAR =====
  if (typeof flatpickr !== 'undefined') {
    const fpConfig = {
      dateFormat: 'd M Y',
      minDate: 'today',
      disableMobile: true,   // keeps custom UI on mobile too
      animate: true,
    };

    // Desktop
    flatpickr('#pf-depart', {
      ...fpConfig,
      onChange: (s, d) => {
        const retPicker = document.querySelector('#pf-return')?._flatpickr;
        if (retPicker) retPicker.set('minDate', d);
      }
    });
    flatpickr('#pf-return', fpConfig);

    // Mobile
    flatpickr('#pmb-depart', {
      ...fpConfig,
      onChange: (s, d) => {
        const retPicker = document.querySelector('#pmb-return')?._flatpickr;
        if (retPicker) retPicker.set('minDate', d);
      }
    });
    flatpickr('#pmb-return', fpConfig);
  }

  // ===== GLASS TOGGLE LIQUID TRANSITION =====
  const toggleBtns = document.querySelectorAll('.glass-toggle-btn');
  const slider = document.querySelector('.glass-toggle-slider');
  const overlay = document.getElementById('page-transition');
  toggleBtns.forEach((btn, idx) => {
    btn.addEventListener('click', (e) => {
      if (btn.classList.contains('active')) { e.preventDefault(); return; }
      e.preventDefault();
      // Move slider
      if (slider) slider.style.transform = idx === 1 ? 'translateX(100%)' : 'translateX(0)';
      // Liquid glass transition
      if (overlay) {
        overlay.classList.add('active');
        setTimeout(() => { window.location.href = btn.href; }, 500);
      } else {
        window.location.href = btn.href;
      }
    });
  });

  // ===== CHAT BUBBLE → WHATSAPP =====
  const chatBubble = document.getElementById('chat-bubble');
  if (chatBubble) {
    chatBubble.addEventListener('click', () => {
      window.open('https://wa.me/917738836277?text=Hi%20Smart%20Voyage%2C%20I%20have%20a%20question%20about%20business%20class%20flights.', '_blank');
    });
  }

  // ===== MOBILE NAV =====
  const hamburger = document.getElementById('p-hamburger');
  const mobileNav = document.getElementById('p-mobile-nav');
  const mobileNavBackdrop = document.getElementById('p-mobile-nav-backdrop');
  const mobileClose = document.getElementById('p-mobile-close');

  function openMobileNav() {
    mobileNav?.classList.add('open');
    mobileNavBackdrop?.classList.add('open');
    hamburger?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    mobileNav?.classList.remove('open');
    mobileNavBackdrop?.classList.remove('open');
    hamburger?.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', openMobileNav);
  mobileClose?.addEventListener('click', closeMobileNav);
  mobileNavBackdrop?.addEventListener('click', closeMobileNav);
  document.querySelectorAll('.p-mob-link').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  // ===== ENHANCED SCROLL REVEAL =====
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.p-reveal').forEach(el => observer.observe(el));

  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== FAQ ACCORDION =====
  document.querySelectorAll('.p-faq-item').forEach(item => {
    item.querySelector('.p-faq-q')?.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.p-faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // ===== FORM TABS =====
  document.querySelectorAll('.p-form-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.p-form-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // ===== SWAP CITIES =====
  const swapBtn = document.getElementById('swap-cities');
  if (swapBtn) {
    swapBtn.addEventListener('click', () => {
      const fromEl = document.getElementById('pf-from');
      const toEl = document.getElementById('pf-to');
      if (fromEl && toEl) {
        const tmp = fromEl.value;
        fromEl.value = toEl.value;
        toEl.value = tmp;
      }
    });
  }

  const mbSwapBtn = document.getElementById('pmb-swap-cities');
  if (mbSwapBtn) {
    mbSwapBtn.addEventListener('click', () => {
      const fromEl = document.getElementById('pmb-from');
      const toEl = document.getElementById('pmb-to');
      if (fromEl && toEl) {
        const tmp = fromEl.value;
        fromEl.value = toEl.value;
        toEl.value = tmp;
      }
    });
  }

  // ===== SMART VOYAGE 2.0: DYNAMIC FLIGHT SEARCH & QUOTATION ENGINE =====
  let currentSearchResults = [];
  let activeSelectedFlight = null;
  let bookingState = {
    flight: null,
    tier: 'Saver',
    passengers: [],
    sedan: {
      required: true,
      vehicleClass: 'Mercedes-Benz E-Class',
      pickupAddress: '',
      pickupDate: '',
      pickupTime: '01:30',
      luggageCount: 2,
      passengerCount: 1,
      notes: ''
    },
    pnr: null
  };
  let holdInterval = null;

  // Format currency helper
  function formatINR(val) {
    if (!val) return '₹0';
    return '₹' + Number(val).toLocaleString('en-IN');
  }

  // Unified Flight Search Executor
  async function executeFlightSearch(searchParams) {
    const { from, to, dep, ret, classTravel, travelers, tripType } = searchParams;
    const resultsSection = document.getElementById('flight-results-view');
    const resultsList = document.getElementById('flight-results-list');
    const routeTitle = document.getElementById('results-route-title');
    const metaSubtitle = document.getElementById('results-meta-subtitle');

    if (!from || !to) {
      alert('Please select both Origin and Destination airports/cities.');
      return;
    }

    if (resultsSection) {
      resultsSection.style.display = 'block';
      if (routeTitle) routeTitle.textContent = `${from} → ${to}`;
      if (metaSubtitle) metaSubtitle.textContent = `${classTravel} Class · ${travelers} Traveler(s) · ${tripType} · Guaranteed Chauffeur Sedan Included`;
      
      // Loading skeleton
      if (resultsList) {
        resultsList.innerHTML = `
          <div style="background:#141722; border:1px solid rgba(196,149,106,0.2); border-radius:16px; padding:32px; text-align:center; color:#e5e2db;">
            <div style="font-size:32px; margin-bottom:12px; animation:spin 1.5s linear infinite;">✈</div>
            <h3 style="font-size:18px; margin-bottom:6px; color:#fff;">Searching Unpublished Wholesale Rates...</h3>
            <p style="font-size:13px; color:#8a867e;">Connecting to global luxury consolidator GDS networks for ${from} → ${to}</p>
          </div>
          <style>@keyframes spin { 0%{transform:rotate(0deg);} 100%{transform:rotate(360deg);} }</style>
        `;
      }

      // Smooth scroll to results
      resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from,
          to,
          departDate: dep,
          returnDate: ret,
          cabinClass: classTravel,
          travelers: parseInt(travelers, 10) || 1,
          tripType
        })
      });

      const data = await response.json();
      if (!data.success || !data.flights || data.flights.length === 0) {
        if (resultsList) {
          resultsList.innerHTML = `
            <div style="background:#141722; border:1px solid rgba(248,113,113,0.3); border-radius:16px; padding:32px; text-align:center; color:#f87171;">
              <h3 style="font-size:18px; margin-bottom:8px;">No Direct Flights Found</h3>
              <p style="font-size:14px; color:#c5c0b6; margin-bottom:16px;">Our VIP Concierge can manually negotiate a private wholesale quote for this corridor.</p>
              <a href="https://wa.me/917738836277?text=${encodeURIComponent('Hi Smart Voyage, please check offline wholesale rates for ' + from + ' to ' + to)}" target="_blank" class="p-card-btn-wa" style="display:inline-flex; width:auto; padding:10px 24px; font-size:14px;">Contact Travel Concierge on WhatsApp</a>
            </div>
          `;
        }
        return;
      }

      currentSearchResults = data.flights;
      renderFlightResults(currentSearchResults);
      buildAirlineFilterPills(currentSearchResults);
    } catch (err) {
      console.error('Flight search error:', err);
      if (resultsList) {
        resultsList.innerHTML = `
          <div style="background:#141722; border:1px solid rgba(248,113,113,0.3); border-radius:16px; padding:32px; text-align:center; color:#f87171;">
            <h3 style="font-size:18px; margin-bottom:8px;">Connection Notice</h3>
            <p style="font-size:14px; color:#c5c0b6; margin-bottom:16px;">Please contact our 24/7 VIP Concierge directly for real-time consolidator fares.</p>
            <a href="https://wa.me/917738836277?text=${encodeURIComponent('Hi Smart Voyage, please share wholesale flight rates for ' + from + ' to ' + to)}" target="_blank" class="p-card-btn-wa" style="display:inline-flex; width:auto; padding:10px 24px; font-size:14px;">Chat on WhatsApp +91 7738836277</a>
          </div>
        `;
      }
    }
  }

  // Render Flight Cards
  function renderFlightResults(flights) {
    const list = document.getElementById('flight-results-list');
    if (!list) return;

    if (!flights || flights.length === 0) {
      list.innerHTML = '<div style="text-align:center; padding:30px; color:#888;">No flights match the selected filter.</div>';
      return;
    }

    list.innerHTML = flights.map(f => {
      const amenitiesHtml = (f.amenities || []).slice(0, 4).map((a, i) => `
        <div class="p-amenity-chip ${i === 1 ? 'gold' : ''}">
          <span>${i === 1 ? '🚘' : '✓'}</span>
          <span>${a}</span>
        </div>
      `).join('');

      const waText = encodeURIComponent(`Hi Smart Voyage, I would like to lock in the wholesale deal on ${f.airline} (${f.flightNumber}) for ${f.fromCity} (${f.from}) → ${f.toCity} (${f.to}) at ${formatINR(f.totalWholesale)}. Please assist with booking.`);

      return `
        <div class="p-flight-card" data-airline-code="${f.airlineCode}">
          <div class="p-flight-card-main">
            <!-- Airline & Aircraft -->
            <div class="p-card-airline-row">
              <div class="p-airline-brand">
                <img src="${f.logo}" alt="${f.airline}" class="p-airline-logo" onerror="this.style.display='none'">
                <div>
                  <span class="p-airline-name">${f.airline}</span>
                  <span class="p-airline-flightno">${f.flightNumber}</span>
                </div>
              </div>
              <span class="p-aircraft-badge">✦ ${f.aircraft || 'Wide-Body Jet'}</span>
            </div>

            <!-- Route Timeline -->
            <div class="p-card-timeline">
              <div class="p-timeline-node">
                <span class="p-node-time">${f.departTime}</span>
                <span class="p-node-code">${f.from}</span>
                <span class="p-node-city">${f.fromCity}</span>
              </div>
              <div class="p-timeline-path">
                <span class="p-path-duration">${f.duration}</span>
                <div class="p-path-line-wrap">
                  <div class="p-path-line"></div>
                  <span class="p-path-plane-icon">✈</span>
                </div>
                <span class="p-path-stop ${f.stops > 0 ? 'has-stop' : ''}">${f.stopDetails || (f.stops === 0 ? 'Non-stop' : '1 Stop')}</span>
              </div>
              <div class="p-timeline-node dest">
                <span class="p-node-time">${f.arriveTime}</span>
                <span class="p-node-code">${f.to}</span>
                <span class="p-node-city">${f.toCity}</span>
              </div>
            </div>

            <!-- Luxury Amenity Chips -->
            <div class="p-card-amenities">
              ${amenitiesHtml}
            </div>
          </div>

          <!-- Pricing & CTAs -->
          <div class="p-flight-card-price">
            <div class="p-price-savings-pill">Save ${f.savingsPercentage || 40}% · ${formatINR(f.totalSavings)} Off</div>
            <div class="p-price-retail">${formatINR(f.totalRetail)}</div>
            <div class="p-price-wholesale">${formatINR(f.totalWholesale)} <span>Wholesale</span></div>
            <div class="p-price-per-pax">${formatINR(f.pricePerPax)} / passenger · all taxes incl.</div>
            <button class="p-card-btn-book" data-flight-id="${f.id}">
              <span>Reserve & Schedule Sedan</span>
              <span>›</span>
            </button>
            <a href="https://wa.me/917738836277?text=${waText}" target="_blank" class="p-card-btn-wa">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              <span>WhatsApp Quote</span>
            </a>
          </div>
        </div>
      `;
    }).join('');

    // Bind Reserve buttons
    list.querySelectorAll('.p-card-btn-book').forEach(btn => {
      btn.addEventListener('click', () => {
        const flightId = btn.getAttribute('data-flight-id');
        const flight = currentSearchResults.find(f => f.id === flightId);
        if (flight) openBookingFunnel(flight);
      });
    });
  }

  // Build filter pills
  function buildAirlineFilterPills(flights) {
    const container = document.getElementById('airline-filter-pills');
    if (!container) return;

    const airlinesMap = {};
    flights.forEach(f => {
      airlinesMap[f.airlineCode] = (airlinesMap[f.airlineCode] || { name: f.airline, count: 0 });
      airlinesMap[f.airlineCode].count++;
    });

    let html = `<button class="p-filter-pill active" data-airline="all">All Airlines (${flights.length})</button>`;
    for (const [code, item] of Object.entries(airlinesMap)) {
      html += `<button class="p-filter-pill" data-airline="${code}">${item.name} (${item.count})</button>`;
    }
    container.innerHTML = html;

    container.querySelectorAll('.p-filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.p-filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const code = btn.getAttribute('data-airline');
        if (code === 'all') {
          renderFlightResults(currentSearchResults);
        } else {
          const filtered = currentSearchResults.filter(f => f.airlineCode === code);
          renderFlightResults(filtered);
        }
      });
    });

    // Sort select
    const sortSelect = document.getElementById('results-sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        const val = sortSelect.value;
        const sorted = [...currentSearchResults];
        if (val === 'price-asc') sorted.sort((a, b) => a.totalWholesale - b.totalWholesale);
        else if (val === 'savings-desc') sorted.sort((a, b) => b.savingsPercentage - a.savingsPercentage);
        else if (val === 'duration-asc') sorted.sort((a, b) => parseInt(a.duration) - parseInt(b.duration));
        renderFlightResults(sorted);
      });
    }
  }

  // Bind Search Buttons
  const desktopSearchBtn = document.getElementById('search-flight-btn');
  if (desktopSearchBtn) {
    desktopSearchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      executeFlightSearch({
        from: document.getElementById('pf-from')?.value || '',
        to: document.getElementById('pf-to')?.value || '',
        dep: document.getElementById('pf-depart')?.value || '',
        ret: document.getElementById('pf-return')?.value || '',
        classTravel: document.getElementById('pf-class')?.value || 'Business',
        travelers: document.getElementById('pf-travelers-count')?.value || '1',
        tripType: document.getElementById('pf-trip-type')?.value || 'Round-Trip'
      });
    });
  }

  const mobileSearchBtn = document.getElementById('pmb-search-btn');
  if (mobileSearchBtn) {
    mobileSearchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      executeFlightSearch({
        from: document.getElementById('pmb-from')?.value || '',
        to: document.getElementById('pmb-to')?.value || '',
        dep: document.getElementById('pmb-depart')?.value || '',
        ret: document.getElementById('pmb-return')?.value || '',
        classTravel: document.getElementById('pmb-class')?.value || 'Business',
        travelers: document.getElementById('pmb-travelers-count')?.value || '1',
        tripType: document.getElementById('pmb-trip-type')?.value || 'Round-Trip'
      });
    });
  }

  // Modify Search Button
  const modifyBtn = document.getElementById('btn-modify-search');
  if (modifyBtn) {
    modifyBtn.addEventListener('click', () => {
      const hero = document.getElementById('p-hero');
      if (hero) hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const fromInp = document.getElementById('pf-from') || document.getElementById('pmb-from');
      if (fromInp) setTimeout(() => fromInp.focus(), 500);
    });
  }

  // ==========================================================================
  // 4-STEP BOOKING FUNNEL WIZARD LOGIC
  // ==========================================================================
  const bookingModal = document.getElementById('booking-funnel-modal');
  const bookingBackdrop = document.getElementById('booking-modal-backdrop');
  const bookingCloseBtn = document.getElementById('booking-modal-close');

  function openBookingFunnel(flight) {
    activeSelectedFlight = flight;
    bookingState = {
      flight: flight,
      tier: 'Saver',
      passengers: [],
      sedan: {
        required: true,
        vehicleClass: 'Mercedes-Benz E-Class',
        pickupAddress: '',
        pickupDate: flight.departDate || '',
        pickupTime: '01:30',
        luggageCount: 2,
        passengerCount: flight.travelers || 1,
        notes: ''
      },
      pnr: null
    };

    // Update Ribbon
    const ribbon = document.getElementById('modal-flight-ribbon');
    if (ribbon) {
      ribbon.innerHTML = `
        <div class="sv-ribbon-airline">
          <img src="${flight.logo}" alt="${flight.airline}" style="height:20px; background:#fff; padding:2px; border-radius:3px;">
          <span>${flight.airline} (${flight.flightNumber})</span>
        </div>
        <div class="sv-ribbon-route">${flight.fromCity} (${flight.from}) ➔ ${flight.toCity} (${flight.to})</div>
        <div class="sv-ribbon-price">${formatINR(flight.totalWholesale)} (${flight.travelers} Pax)</div>
      `;
    }

    // Update Tier prices
    const saverPriceEl = document.getElementById('tier-saver-price');
    const flexPriceEl = document.getElementById('tier-flex-price');
    const flexTotal = Math.round(flight.totalWholesale * 1.10);
    if (saverPriceEl) saverPriceEl.textContent = formatINR(flight.totalWholesale);
    if (flexPriceEl) flexPriceEl.textContent = formatINR(flexTotal);

    // Reset Tier Selection to Saver
    selectTier('Saver');
    setWizardStep(1);

    bookingBackdrop?.classList.add('active');
    bookingModal?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeBookingFunnel() {
    bookingBackdrop?.classList.remove('active');
    bookingModal?.classList.remove('active');
    document.body.style.overflow = '';
    if (holdInterval) clearInterval(holdInterval);
  }

  bookingCloseBtn?.addEventListener('click', closeBookingFunnel);
  bookingBackdrop?.addEventListener('click', closeBookingFunnel);

  function setWizardStep(stepNum) {
    document.querySelectorAll('.sv-step-item').forEach(item => {
      const s = parseInt(item.dataset.step, 10);
      item.classList.remove('active', 'completed');
      if (s === stepNum) item.classList.add('active');
      else if (s < stepNum) item.classList.add('completed');
    });

    document.querySelectorAll('.sv-wizard-content').forEach(c => c.classList.remove('active'));
    const current = document.getElementById(`wizard-step-${stepNum}`);
    if (current) current.classList.add('active');

    if (bookingModal) bookingModal.scrollTop = 0;
  }

  // Tier Selection
  function selectTier(tierName) {
    bookingState.tier = tierName;
    const saverCard = document.getElementById('tier-saver-card');
    const flexCard = document.getElementById('tier-flex-card');
    const saverBtn = saverCard?.querySelector('.sv-btn-tier-select');
    const flexBtn = flexCard?.querySelector('.sv-btn-tier-select');

    if (tierName === 'Saver') {
      saverCard?.classList.add('selected');
      flexCard?.classList.remove('selected');
      if (saverBtn) { saverBtn.classList.add('active'); saverBtn.textContent = 'Selected'; }
      if (flexBtn) { flexBtn.classList.remove('active'); flexBtn.textContent = 'Select Business Flex'; }
    } else {
      flexCard?.classList.add('selected');
      saverCard?.classList.remove('selected');
      if (flexBtn) { flexBtn.classList.add('active'); flexBtn.textContent = 'Selected'; }
      if (saverBtn) { saverBtn.classList.remove('active'); saverBtn.textContent = 'Select Business Saver'; }
    }
  }

  document.getElementById('tier-saver-card')?.addEventListener('click', () => selectTier('Saver'));
  document.getElementById('tier-flex-card')?.addEventListener('click', () => selectTier('Flex'));

  // Step 1 -> Step 2
  document.getElementById('btn-step1-next')?.addEventListener('click', () => {
    generatePassengerForms(activeSelectedFlight?.travelers || 1);
    setWizardStep(2);
  });

  // Generate Passenger Form Fields
  function generatePassengerForms(count) {
    const container = document.getElementById('passenger-forms-container');
    if (!container) return;

    let html = '';
    for (let i = 1; i <= count; i++) {
      html += `
        <div class="sv-pax-box">
          <div class="sv-pax-heading">
            <span>👤</span>
            <span>Passenger ${i} ${i === 1 ? '(Lead Traveler)' : ''}</span>
          </div>
          <div class="sv-form-grid">
            <div class="sv-form-group">
              <label class="sv-label">Title *</label>
              <select class="sv-input" id="pax-${i}-title" required>
                <option value="Mr">Mr</option>
                <option value="Mrs">Mrs</option>
                <option value="Ms">Ms</option>
                <option value="Dr">Dr</option>
              </select>
            </div>
            <div class="sv-form-group">
              <label class="sv-label">First / Given Name (as on Passport) *</label>
              <input type="text" class="sv-input" id="pax-${i}-first" placeholder="e.g. Rajesh" required>
            </div>
            <div class="sv-form-group">
              <label class="sv-label">Last / Surname *</label>
              <input type="text" class="sv-input" id="pax-${i}-last" placeholder="e.g. Mehta" required>
            </div>
            <div class="sv-form-group">
              <label class="sv-label">Date of Birth *</label>
              <input type="date" class="sv-input" id="pax-${i}-dob" required>
            </div>
            <div class="sv-form-group">
              <label class="sv-label">Passport Number *</label>
              <input type="text" class="sv-input" id="pax-${i}-passport" placeholder="e.g. Z4892019" required style="text-transform:uppercase;">
            </div>
            <div class="sv-form-group">
              <label class="sv-label">Passport Expiry Date *</label>
              <input type="date" class="sv-input" id="pax-${i}-expiry" required>
            </div>
            <div class="sv-form-group">
              <label class="sv-label">Nationality *</label>
              <input type="text" class="sv-input" id="pax-${i}-nationality" value="Indian" required>
            </div>
            <div class="sv-form-group">
              <label class="sv-label">Frequent Flyer Program (Optional)</label>
              <input type="text" class="sv-input" id="pax-${i}-ffp" placeholder="e.g. EK-982104">
            </div>
            ${i === 1 ? `
              <div class="sv-form-group">
                <label class="sv-label">Email Address (for E-Ticket) *</label>
                <input type="email" class="sv-input" id="pax-1-email" placeholder="e.g. rajesh@example.com" required>
              </div>
              <div class="sv-form-group">
                <label class="sv-label">Mobile / WhatsApp Number (for Chauffeur Dispatch) *</label>
                <input type="tel" class="sv-input" id="pax-1-phone" placeholder="e.g. +91 9820199882" required>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }
    container.innerHTML = html;
  }

  // Step 2 Form Submission
  const paxForm = document.getElementById('passenger-info-form');
  if (paxForm) {
    paxForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const count = activeSelectedFlight?.travelers || 1;
      const passengers = [];

      for (let i = 1; i <= count; i++) {
        const title = document.getElementById(`pax-${i}-title`)?.value || 'Mr';
        const firstName = document.getElementById(`pax-${i}-first`)?.value || '';
        const lastName = document.getElementById(`pax-${i}-last`)?.value || '';
        const dob = document.getElementById(`pax-${i}-dob`)?.value || '';
        const passportNo = document.getElementById(`pax-${i}-passport`)?.value || '';
        const passportExpiry = document.getElementById(`pax-${i}-expiry`)?.value || '';
        const nationality = document.getElementById(`pax-${i}-nationality`)?.value || 'Indian';
        const frequentFlyer = document.getElementById(`pax-${i}-ffp`)?.value || '';
        const email = (i === 1) ? document.getElementById('pax-1-email')?.value || '' : '';
        const phone = (i === 1) ? document.getElementById('pax-1-phone')?.value || '' : '';

        passengers.push({
          title, firstName, lastName, dob, passportNo, passportExpiry, nationality, frequentFlyer, email, phone
        });
      }

      bookingState.passengers = passengers;

      // Pre-fill sedan date
      const sedanDateInput = document.getElementById('sedan-date');
      if (sedanDateInput && activeSelectedFlight?.departDate) {
        sedanDateInput.value = activeSelectedFlight.departDate;
      }

      setWizardStep(3);
    });
  }

  document.getElementById('btn-step2-back')?.addEventListener('click', () => setWizardStep(1));
  document.getElementById('btn-step3-back')?.addEventListener('click', () => setWizardStep(2));

  // Sedan Car Selection
  document.querySelectorAll('.sv-car-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.sv-car-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      bookingState.sedan.vehicleClass = opt.dataset.car;
    });
  });

  // Step 3 Sedan Submission -> Backend API
  const sedanForm = document.getElementById('sedan-scheduler-form');
  if (sedanForm) {
    sedanForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('btn-step3-submit');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Holding Fare & Booking Sedan...</span>';
      }

      const address = document.getElementById('sedan-address')?.value || '';
      const date = document.getElementById('sedan-date')?.value || '';
      const time = document.getElementById('sedan-time')?.value || '01:30';
      const luggage = document.getElementById('sedan-luggage')?.value || '2';
      const notes = document.getElementById('sedan-notes')?.value || '';

      bookingState.sedan.pickupAddress = address;
      bookingState.sedan.pickupDate = date;
      bookingState.sedan.pickupTime = time;
      bookingState.sedan.luggageCount = parseInt(luggage, 10);
      bookingState.sedan.notes = notes;

      try {
        const response = await fetch('/api/bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            flight: {
              ...bookingState.flight,
              tier: bookingState.tier === 'Flex' ? 'Business Flex' : 'Business Saver',
              finalTotal: bookingState.tier === 'Flex' 
                ? Math.round(bookingState.flight.totalWholesale * 1.10) 
                : bookingState.flight.totalWholesale
            },
            passengers: bookingState.passengers,
            sedanTransfer: {
              required: true,
              vehicleClass: bookingState.sedan.vehicleClass,
              pickupDate: date,
              pickupTime: time,
              pickupAddress: address,
              dropoffLocation: `${bookingState.flight.fromAirport || bookingState.flight.from} Premium Departure Terminal`,
              luggageCount: parseInt(luggage, 10),
              passengerCount: bookingState.passengers.length,
              specialInstructions: notes
            },
            notes: `Website booking for ${bookingState.flight.airline} (${bookingState.flight.flightNumber}). Tier: ${bookingState.tier}. Sedan: ${bookingState.sedan.vehicleClass}.`
          })
        });

        const resData = await response.json();
        if (resData.success) {
          bookingState.pnr = resData.pnr;
          displayConfirmation(resData.booking);
          setWizardStep(4);
        } else {
          alert('Error holding reservation: ' + (resData.error || 'Please try again.'));
        }
      } catch (err) {
        console.error('Booking submission error:', err);
        alert('Network connection error. Please contact our 24/7 Concierge directly on +91 7738836277.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Hold Fare & Generate PNR</span> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
        }
      }
    });
  }

  // Display Step 4 Confirmation
  function displayConfirmation(booking) {
    const pnrEl = document.getElementById('conf-pnr-code');
    const summaryBox = document.getElementById('conf-summary-box');
    const leadPax = booking.passengers[0];
    if (pnrEl) pnrEl.textContent = booking.pnr;

    if (summaryBox) {
      summaryBox.innerHTML = `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; font-size:13px;">
          <div><strong style="color:#fff;">Lead Passenger:</strong> <span style="color:#ded8ce;">${leadPax.title} ${leadPax.firstName} ${leadPax.lastName}</span></div>
          <div><strong style="color:#fff;">Contact:</strong> <span style="color:#ded8ce;">${leadPax.phone}</span></div>
          <div><strong style="color:#fff;">Flight Itinerary:</strong> <span style="color:#c4956a;">${booking.flight.airline} ${booking.flight.flightNumber} (${booking.flight.from} → ${booking.flight.to})</span></div>
          <div><strong style="color:#fff;">Cabin Tier:</strong> <span style="color:#34d399;">${booking.flight.tier || 'Business Class'}</span></div>
          <div><strong style="color:#fff;">Sedan Pickup:</strong> <span style="color:#ded8ce;">${booking.sedanTransfer.vehicleClass} on ${booking.sedanTransfer.pickupDate} @ ${booking.sedanTransfer.pickupTime}</span></div>
          <div><strong style="color:#fff;">Doorstep Address:</strong> <span style="color:#ded8ce;">${booking.sedanTransfer.pickupAddress}</span></div>
          <div style="grid-column:span 2; border-top:1px solid rgba(255,255,255,0.08); padding-top:10px; margin-top:4px;">
            <strong style="color:#fff;">Total Guaranteed Wholesale Fare:</strong>
            <span style="font-size:16px; font-weight:800; color:#34d399; margin-left:8px;">${formatINR(booking.flight.finalTotal || booking.flight.totalWholesale)}</span>
            <span style="font-size:11px; color:#8a867e; margin-left:6px;">(Includes all taxes & private chauffeur transfer)</span>
          </div>
        </div>
      `;
    }

    // Start 24h Countdown Timer
    startHoldCountdown();

    // WhatsApp Concierge Button
    const waBtn = document.getElementById('btn-wa-confirm');
    if (waBtn) {
      const msg = `Hi Smart Voyage Concierge, I just reserved Booking Reference ${booking.pnr}.\n✈ Flight: ${booking.flight.airline} ${booking.flight.flightNumber} (${booking.flight.from} → ${booking.flight.to})\n🚘 Sedan: ${booking.sedanTransfer.vehicleClass}\n👤 Lead Passenger: ${leadPax.title} ${leadPax.firstName} ${leadPax.lastName}\n💰 Wholesale Total: ${formatINR(booking.flight.finalTotal || booking.flight.totalWholesale)}\nPlease issue my E-Ticket.`;
      waBtn.onclick = () => window.open(`https://wa.me/917738836277?text=${encodeURIComponent(msg)}`, '_blank');
    }

    // View E-ticket button
    const eticketBtn = document.getElementById('btn-view-eticket');
    if (eticketBtn) {
      eticketBtn.onclick = () => {
        closeBookingFunnel();
        openManageBookingModal(booking.pnr, leadPax.phone);
      };
    }
  }

  function startHoldCountdown() {
    if (holdInterval) clearInterval(holdInterval);
    let secondsLeft = 24 * 3600 - 15;
    const timerEl = document.getElementById('hold-countdown');
    
    function update() {
      const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
      const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
      const secs = String(secondsLeft % 60).padStart(2, '0');
      if (timerEl) timerEl.textContent = `${hrs}:${mins}:${secs}`;
      if (secondsLeft > 0) secondsLeft--;
      else clearInterval(holdInterval);
    }
    update();
    holdInterval = setInterval(update, 1000);
  }

  // ==========================================================================
  // CLIENT MANAGE BOOKING & DIGITAL E-TICKET PORTAL
  // ==========================================================================
  const manageModal = document.getElementById('manage-booking-modal');
  const manageBackdrop = document.getElementById('manage-modal-backdrop');
  const manageCloseBtn = document.getElementById('manage-modal-close');
  const openManageBtn = document.getElementById('open-manage-booking-btn');
  const mobManageLink = document.getElementById('p-mob-manage-link');

  function openManageBookingModal(prefillPnr = '', prefillPhone = '') {
    const searchView = document.getElementById('manage-search-view');
    const ticketView = document.getElementById('manage-ticket-view');
    const pnrInp = document.getElementById('lookup-pnr');
    const phoneInp = document.getElementById('lookup-phone');
    const errEl = document.getElementById('lookup-error');

    if (errEl) errEl.style.display = 'none';

    if (prefillPnr) {
      if (pnrInp) pnrInp.value = prefillPnr;
      if (phoneInp) phoneInp.value = prefillPhone;
      fetchAndRenderETicket(prefillPnr, prefillPhone);
    } else {
      if (searchView) searchView.style.display = 'block';
      if (ticketView) ticketView.style.display = 'none';
      if (pnrInp) setTimeout(() => pnrInp.focus(), 300);
    }

    manageBackdrop?.classList.add('active');
    manageModal?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeManageBookingModal() {
    manageBackdrop?.classList.remove('active');
    manageModal?.classList.remove('active');
    document.body.style.overflow = '';
  }

  openManageBtn?.addEventListener('click', () => openManageBookingModal());
  mobManageLink?.addEventListener('click', (e) => {
    e.preventDefault();
    closeMobileNav();
    openManageBookingModal();
  });
  manageCloseBtn?.addEventListener('click', closeManageBookingModal);
  manageBackdrop?.addEventListener('click', closeManageBookingModal);

  // Manage Lookup Form Submit
  const pnrLookupForm = document.getElementById('pnr-lookup-form');
  if (pnrLookupForm) {
    pnrLookupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pnr = document.getElementById('lookup-pnr')?.value.trim();
      const phone = document.getElementById('lookup-phone')?.value.trim();
      if (!pnr) return;
      fetchAndRenderETicket(pnr, phone);
    });
  }

  async function fetchAndRenderETicket(pnr, phone) {
    const errEl = document.getElementById('lookup-error');
    const submitBtn = document.getElementById('btn-lookup-submit');
    if (errEl) errEl.style.display = 'none';
    if (submitBtn) { submitBtn.disabled = true; submitBtn.innerHTML = '<span>Verifying Reservation...</span>'; }

    try {
      const res = await fetch(`/api/bookings/${encodeURIComponent(pnr)}?phone=${encodeURIComponent(phone || '')}`);
      const data = await res.json();

      if (!data.success || !data.booking) {
        if (errEl) {
          errEl.textContent = data.error || `No reservation found for reference "${pnr}". Please verify spelling.`;
          errEl.style.display = 'block';
        }
        return;
      }

      renderDigitalETicket(data.booking);
    } catch (err) {
      console.error('PNR lookup error:', err);
      if (errEl) {
        errEl.textContent = 'Server connection issue. Please retry or contact concierge.';
        errEl.style.display = 'block';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Retrieve E-Ticket & Itinerary</span>';
      }
    }
  }

  function renderDigitalETicket(b) {
    const searchView = document.getElementById('manage-search-view');
    const ticketView = document.getElementById('manage-ticket-view');
    const cardEl = document.getElementById('eticket-printable-card');
    if (!cardEl) return;

    const leadPax = b.passengers[0] || {};
    const paxList = b.passengers.map(p => `${p.title} ${p.firstName} ${p.lastName} (${p.passportNo || 'Passport on file'})`).join(', ');
    const statusText = b.status === 'ticketed' ? 'CONFIRMED & TICKETED' : b.status === 'sedan_dispatched' ? 'SEDAN DISPATCHED' : 'RESERVATION SECURED';

    cardEl.innerHTML = `
      <!-- Top Brand Header -->
      <div class="sv-eticket-topbar">
        <div class="sv-eticket-top-brand">SMART<span>VOYAGE</span> · VIP E-TICKET</div>
        <div class="sv-eticket-status-badge">✦ ${statusText}</div>
      </div>

      <!-- Ticket Body -->
      <div class="sv-eticket-body">
        <!-- Flight Hero -->
        <div class="sv-eticket-flight-hero">
          <div>
            <div class="sv-eticket-city-big">${b.flight.fromCity} (${b.flight.from})</div>
            <div class="sv-eticket-city-sub">Depart: ${b.flight.departDate || 'Flexible'} · ${b.flight.departTime || '04:30'}</div>
          </div>
          <div style="text-align:center; font-size:24px; color:#c4956a;">➔</div>
          <div style="text-align:right;">
            <div class="sv-eticket-city-big">${b.flight.toCity} (${b.flight.to})</div>
            <div class="sv-eticket-city-sub">Arrive: ${b.flight.arriveTime || '14:15'} (${b.flight.stopDetails || 'Non-stop'})</div>
          </div>
        </div>

        <!-- Meta Grid -->
        <div class="sv-eticket-meta-grid">
          <div class="sv-eticket-meta-item">
            <label>Airline & Flight</label>
            <strong>${b.flight.airline} ${b.flight.flightNumber}</strong>
          </div>
          <div class="sv-eticket-meta-item">
            <label>Cabin Class</label>
            <strong style="color:#a57a52;">${b.flight.tier || b.flight.cabinClass || 'Business Class'}</strong>
          </div>
          <div class="sv-eticket-meta-item">
            <label>Passengers (${b.passengers.length})</label>
            <strong>${leadPax.title} ${leadPax.firstName} ${leadPax.lastName}</strong>
          </div>
          <div class="sv-eticket-meta-item">
            <label>Baggage Allowance</label>
            <strong>40kg + 2 Cabin Bags</strong>
          </div>
        </div>

        ${b.passengers.length > 1 ? `
          <div style="font-size:12px; color:#666; margin-bottom:16px;">
            <strong>All Travelers:</strong> ${paxList}
          </div>
        ` : ''}

        <!-- Complimentary Luxury Sedan Voucher -->
        ${b.sedanTransfer && b.sedanTransfer.required ? `
          <div class="sv-eticket-sedan-voucher">
            <div class="sv-sedan-voucher-title">
              <span>🚘</span>
              <span>COMPLIMENTARY LUXURY CHAUFFEUR TRANSFER VOUCHER</span>
            </div>
            <div class="sv-sedan-voucher-details">
              <strong>Vehicle Class:</strong> ${b.sedanTransfer.vehicleClass || 'Mercedes-Benz E-Class'}<br>
              <strong>Pickup Scheduled:</strong> ${b.sedanTransfer.pickupDate || b.flight.departDate} at ${b.sedanTransfer.pickupTime || '01:30'}<br>
              <strong>Pickup Doorstep:</strong> ${b.sedanTransfer.pickupAddress || 'Address on record with Concierge'}<br>
              <strong>Drop-off Terminal:</strong> ${b.sedanTransfer.dropoffLocation || 'International Departures Terminal'}<br>
              <strong>Status:</strong> <span style="color:#10b981; font-weight:700;">Chauffeur Assigned & Monitored</span>
            </div>
          </div>
        ` : ''}

        <!-- Barcode Row -->
        <div class="sv-eticket-barcode-row">
          <div class="sv-barcode-graphic">||| | |||| | || ||||| || | |||</div>
          <div class="sv-eticket-pnr-box">
            <label>BOOKING REFERENCE (PNR)</label>
            <strong>${b.pnr}</strong>
          </div>
        </div>
      </div>
    `;

    if (searchView) searchView.style.display = 'none';
    if (ticketView) ticketView.style.display = 'block';

    const backLookupBtn = document.getElementById('btn-back-lookup');
    if (backLookupBtn) {
      backLookupBtn.onclick = () => {
        if (ticketView) ticketView.style.display = 'none';
        if (searchView) searchView.style.display = 'block';
      };
    }
  }
  // ===== CONTACT FORM → WHATSAPP =====
  const contactForm = document.getElementById('premium-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(contactForm);
      const name = contactForm.querySelector('input[type="text"]')?.value || '';
      const msg = `Hi Smart Voyage, I'm ${name}. I'd like to book a premium flight.`;
      window.open(`https://wa.me/917738836277?text=${encodeURIComponent(msg)}`, '_blank');
    });
  }

  // ===== PREMIUM PLANE FOLLOW ANIMATION =====
  const plane = document.getElementById('premium-plane');
  if (plane) {
    let px = -60, py = -60, tx = 0, ty = 0, angle = 45;
    document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
    function animPlane() {
      px += (tx - px - 30) * 0.03;
      py += (ty - py - 30) * 0.03;
      const dx = tx - px - 30, dy = ty - py - 30;
      angle += (Math.atan2(dy, dx) * 180 / Math.PI - 90 - angle) * 0.05;
      plane.style.left = px + 'px';
      plane.style.top = py + 'px';
      plane.style.transform = `rotate(${angle}deg)`;
      requestAnimationFrame(animPlane);
    }
    animPlane();
    // Hide on mobile
    if (window.innerWidth < 768) plane.style.display = 'none';
  }

  // ===== BUTTON MICRO-INTERACTIONS =====
  document.querySelectorAll('.btn-copper, .btn-outline-w, .p-deal-btn, .p-offer-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      btn.style.transition = 'all 0.2s cubic-bezier(0.4,0,0.2,1)';
    });
  });

  // ===== LOAD ADMIN DATA (if available) =====
  try {
    const stored = localStorage.getItem('sv_data');
    if (stored) {
      const data = JSON.parse(stored);
      if (data.premium) {
        // Update hero
        const h1 = document.querySelector('.p-hero h1');
        if (h1 && data.premium.hero?.headline) {
          const parts = data.premium.hero.headline.split('\n');
          h1.innerHTML = parts[0] + (parts[1] ? `<span class="highlight">${parts[1]}</span>` : '');
        }
        // Update destinations
        if (data.premium.destinations) {
          const cards = document.querySelectorAll('.p-deal-card');
          data.premium.destinations.forEach((dest, i) => {
            if (cards[i]) {
              const cityEl = cards[i].querySelector('.p-deal-city');
              const priceEl = cards[i].querySelector('.p-deal-price');
              if (cityEl && dest.name) cityEl.textContent = dest.name;
              if (priceEl && dest.from) priceEl.textContent = dest.from;
            }
          });
        }
        // Update benefits
        if (data.premium.benefits) {
          const benefitCards = document.querySelectorAll('.p-benefit-card');
          data.premium.benefits.forEach((b, i) => {
            if (benefitCards[i]) {
              const title = benefitCards[i].querySelector('h3');
              const desc = benefitCards[i].querySelector('p');
              if (title && b.title) title.textContent = b.title;
              if (desc && b.description) desc.textContent = b.description;
            }
          });
        }
      }
    }
  } catch (e) { /* silently fail */ }

  // Destination Tabs
  document.querySelectorAll('.p-dest-tab').forEach(tab => {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.p-dest-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.p-dest-region').forEach(r => r.classList.add('hidden'));
      this.classList.add('active');
      const region = this.dataset.region;
      const target = document.querySelector(`.p-dest-region[data-region="${region}"]`);
      if (target) target.classList.remove('hidden');
    });
  });
  // ===== REVIEW CAROUSEL =====
  // ===== REVIEW CAROUSEL =====
  (function () {
    const reviews = [
      { date: "Yesterday", title: "Luxury sedan was a great touch", text: "The complimentary sedan pickup to the airport was the cherry on top. Already booked my second trip through Smart Voyage — won't go anywhere else..." },
      { date: "Yesterday", title: "Best business class deal ever", text: "We saved over 30% on Emirates business class for our entire corporate team. The concierge handled every detail perfectly. Highly recommended..." },
      { date: "Yesterday", title: "Responsive and professional", text: "Got back to me within minutes on WhatsApp. Booked Singapore Airlines business class at a price I've never seen publicly listed. Outstanding service..." },
      { date: "2 days ago", title: "Clear communication", text: "Clear communication. Followed through on initial promises to the letter. I got a great deal on a flight that hasn't been matched anywhere else online..." },
      { date: "2 days ago", title: "Glenn Brown was amazing", text: "Glenn Brown was amazing. Helped get my parents to their meeting in Berlin. Wouldn't have been able to get them there without Smart Voyage..." },
      { date: "3 days ago", title: "I had a great experience with Smart Voyage", text: "I had a great experience with Smart Voyage while going through the process of finding a decent flight at an okay price. They delivered beyond expectations..." },
      { date: "3 days ago", title: "First class upgrade surprise", text: "Booked business class and received a complimentary upgrade to first class. The Smart Voyage team went above and beyond for my anniversary trip..." },
      { date: "4 days ago", title: "Corporate travel sorted perfectly", text: "Our company uses Smart Voyage for all executive travel. Consistent savings of 20–35% across all bookings. The relationship manager is fantastic..." },
      { date: "4 days ago", title: "Mumbai to London seamless", text: "Booked a Mumbai to London business class ticket at nearly 40% off the airline listed price. Everything from booking to boarding was perfect..." },
      { date: "5 days ago", title: "Lufthansa deal was unreal", text: "Got Lufthansa business class to Frankfurt at a price that seemed too good to be true. It was real. Arrived refreshed and ready for my conference..." },
      { date: "5 days ago", title: "24/7 support actually works", text: "Called at 11pm for an urgent rebooking. Agent sorted everything in under 20 minutes. This is what true premium service looks like..." },
      { date: "6 days ago", title: "Repeat customer for a reason", text: "This is my fifth booking with Smart Voyage. Every time the pricing is sharp, the service is warm, and the sedan is always on time..." },
      { date: "1 week ago", title: "Qatar Airways deal perfection", text: "Flew Qatar Airways business class to Doha for a price I'd normally pay for economy. The Qsuite experience was phenomenal. Thank you Smart Voyage..." },
      { date: "1 week ago", title: "Singapore Airlines Suites experience", text: "Booked Singapore Airlines Suites class. The Smart Voyage team negotiated something truly special. One of the best travel experiences of my life..." },
      { date: "1 week ago", title: "Highly professional team", text: "From the first WhatsApp message to boarding, everything was handled with precision. Knowledgeable, fast, and genuinely cares about clients..." },
      { date: "1 week ago", title: "Stress-free luxury booking", text: "Never knew booking business class could be this easy. Smart Voyage handles everything — flights, lounge access info, and arrival transfer details..." },
      { date: "2 weeks ago", title: "Emirates deal was outstanding", text: "Flew Emirates business class to Dubai at 35% below retail. The onboard bar and flat bed were incredible. Smart Voyage made it happen within hours..." },
      { date: "2 weeks ago", title: "Would recommend to everyone", text: "Recommended Smart Voyage to my entire network. Three colleagues have since booked through them. All had the exact same great experience..." }
    ];

    const grid = document.getElementById('rev-grid');
    const btnNext = document.getElementById('rev-next');
    const btnPrev = document.getElementById('rev-prev');
    if (!grid) return;

    const PER_PAGE = 3;
    let page = 0;
    const totalPages = Math.ceil(reviews.length / PER_PAGE);
    const mq480 = window.matchMedia('(max-width: 768px)');

    function makeCard(r) {
      return `
      <div class="p-rev-card">
        <div class="p-rev-date">${r.date}</div>
        <div class="p-rev-stars">
          <span class="p-rev-star">★</span>
          <span class="p-rev-star">★</span>
          <span class="p-rev-star">★</span>
          <span class="p-rev-star">★</span>
          <span class="p-rev-star">★</span>
        </div>
        <div class="p-rev-title">${r.title}</div>
        <p class="p-rev-text">${r.text}</p>
      </div>`;
    }

    function renderDesktop(p) {
      const slice = reviews.slice(p * PER_PAGE, p * PER_PAGE + PER_PAGE);
      grid.classList.remove('reviews-marquee');
      grid.style.animation = '';
      grid.style.transform = '';
      grid.innerHTML = slice.map(makeCard).join('');
      grid.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      grid.style.opacity = '1';
    }

    function renderMobile() {
      grid.classList.add('reviews-marquee');
      // Duplicate reviews for seamless infinite scroll loop
      const allCards = reviews.map(makeCard).join('');
      grid.innerHTML = allCards + allCards;
    }

    function render() {
      if (mq480.matches) {
        renderMobile();
      } else {
        renderDesktop(page);
      }
    }

    render();

    btnNext?.addEventListener('click', () => {
      if (mq480.matches) return;
      page = (page + 1) % totalPages;
      renderDesktop(page);
    });

    btnPrev?.addEventListener('click', () => {
      if (mq480.matches) return;
      page = (page - 1 + totalPages) % totalPages;
      renderDesktop(page);
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(render, 120);
    });

    // ── DESKTOP SLIDE ANIMATION (runs after reviews are rendered) ──
    let slidePage = 0;
    let animating = false;

    function showPage(newPage, direction) {
      if (animating || mq480.matches) return;
      animating = true;

      const currentCards = [...grid.querySelectorAll('.p-rev-card')];

      currentCards.forEach(c => c.classList.add('rev-fade-out'));

      const t1 = setTimeout(() => {
        slidePage = newPage;
        renderDesktop(slidePage);

        const nextCards = [...grid.querySelectorAll('.p-rev-card')];
        nextCards.forEach(c => c.classList.add('rev-fade-in'));

        const t2 = setTimeout(() => {
          nextCards.forEach(c => {
            c.classList.remove('rev-fade-in');
          });
          animating = false;
        }, 650);

      }, 260);
    }
    // Override the plain prev/next listeners with animated ones
    btnNext?.addEventListener('click', () => {
      if (mq480.matches) return;
      animating = false;
      showPage((slidePage + 1) % totalPages, 'next');
    });

    btnPrev?.addEventListener('click', () => {
      if (mq480.matches) return;
      animating = false;
      showPage((slidePage - 1 + totalPages) % totalPages, 'prev');
    });

  })();

  // ===== MOBILE BOOKING SECTION INITIALIZATION =====
  // Trip Type Select
  const mbTripSelect = document.getElementById('pmb-trip-select');
  if (mbTripSelect) {
    const trigger = mbTripSelect.querySelector('.pf-select-trigger');
    const options = mbTripSelect.querySelectorAll('.pf-select-option');
    const label = document.getElementById('pmb-trip-label');
    const hidden = document.getElementById('pmb-trip-type');

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      mbTripSelect.classList.toggle('open');
      document.getElementById('pmb-class-select')?.classList.remove('open');
    });

    options.forEach(opt => {
      opt.addEventListener('click', () => {
        options.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        label.textContent = opt.dataset.value;
        hidden.value = opt.dataset.value;
        mbTripSelect.classList.remove('open');
      });
    });

    document.addEventListener('click', () => mbTripSelect.classList.remove('open'));
  }

  // Passenger + Class Modal for Mobile
  (function initMbPaxModal() {
    const trigger = document.getElementById('pmb-class-select');
    const modal = document.getElementById('pmb-pax-modal');
    const backdrop = document.getElementById('pmb-pax-backdrop');
    const closeBtn = document.getElementById('pmb-pax-close');
    const applyBtn = document.getElementById('pmb-pax-apply');
    const errorEl = document.getElementById('pmb-pax-error');
    if (!trigger || !modal) return;

    const counts = { adults: 1, children: 0, infants: 0 };
    const limits = { adults: { min: 1, max: 9 }, children: { min: 0, max: 8 }, infants: { min: 0, max: 1 } };
    let selectedClass = 'Business';

    function updateLabel() {
      const total = counts.adults + counts.children + counts.infants;
      const label = document.getElementById('pmb-class-label');
      if (label) label.textContent = `${selectedClass} · ${total} Traveler${total > 1 ? 's' : ''}`;
      document.getElementById('pmb-class').value = selectedClass;
      document.getElementById('pmb-travelers-count').value = total;
    }

    function renderCounts() {
      ['adults', 'children', 'infants'].forEach(type => {
        const numEl = document.getElementById(`pmb-count-${type}`);
        if (numEl) numEl.textContent = counts[type];
        modal.querySelectorAll(`.pax-btn[data-type="${type}"]`).forEach(btn => {
          if (btn.dataset.dir === '-') btn.disabled = counts[type] <= limits[type].min;
          if (btn.dataset.dir === '+') btn.disabled = counts[type] >= limits[type].max;
        });
      });
    }

    trigger.querySelector('.pf-select-trigger').addEventListener('click', () => {
      backdrop.classList.add('open');
      modal.classList.add('open');
      errorEl.textContent = '';
    });

    backdrop.addEventListener('click', () => { backdrop.classList.remove('open'); modal.classList.remove('open'); });
    closeBtn.addEventListener('click', () => { backdrop.classList.remove('open'); modal.classList.remove('open'); });

    modal.querySelectorAll('.pax-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.type;
        const dir = btn.dataset.dir;
        errorEl.textContent = '';
        if (dir === '+') {
          if (counts[type] >= limits[type].max) { errorEl.textContent = `Maximum reached`; return; }
          if (counts.adults + counts.children + counts.infants >= 9) { errorEl.textContent = 'Maximum 9 passengers total'; return; }
          counts[type]++;
        } else {
          if (counts[type] <= limits[type].min) return;
          counts[type]--;
        }
        renderCounts();
      });
    });

    modal.querySelectorAll('.pax-class-option').forEach(opt => {
      opt.addEventListener('click', () => {
        modal.querySelectorAll('.pax-class-option').forEach(o => {
          o.classList.remove('active');
          const chk = o.querySelector('.pax-check');
          if (chk) chk.remove();
        });
        opt.classList.add('active');
        selectedClass = opt.dataset.class;
        if (!opt.querySelector('.pax-check')) {
          const chk = document.createElement('span');
          chk.className = 'pax-check';
          chk.textContent = '✓';
          opt.appendChild(chk);
        }
      });
    });

    applyBtn.addEventListener('click', () => { updateLabel(); backdrop.classList.remove('open'); modal.classList.remove('open'); });
    renderCounts();
    updateLabel();
  })();
  // ===== FOLLOW PLANE — Business Class Gold =====
  (function initPremiumPlane() {
    const isMobile = () => window.innerWidth <= 768;

    // ── MOBILE: ambient drifting gold plane ──
    if (isMobile()) {
      const ambient = document.createElement('div');
      ambient.id = 'premium-ambient-plane';
      ambient.innerHTML = '✈';
      ambient.style.cssText = `
      display: block;
      position: fixed;
      pointer-events: none;
      z-index: 9500;
      font-size: 2.2rem;
      left: -80px;
      top: 70%;
      background: linear-gradient(135deg, #ffe8a3 0%, #c4956a 50%, #a57a52 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      filter: drop-shadow(0 0 14px rgba(196, 149, 106, 1));
      animation: premiumAmbientDrift 20s linear 3s infinite;
    `;
      document.body.appendChild(ambient);

      const style = document.createElement('style');
      style.textContent = `
      @keyframes premiumAmbientDrift {
        0%   { left: -80px;  top: 70%; opacity: 0.5;    transform: rotate(-8deg)  scale(1);    }
        8%   {               top: 70%; opacity: 0.5;                                             }
        35%  { left: 35vw;   top: 52%; opacity: 0.5; transform: rotate(-11deg) scale(1.1);  }
        65%  { left: 68vw;   top: 35%; opacity: 0.5;  transform: rotate(-8deg)  scale(1.05); }
        88%  {               top: 20%; opacity: 0.5;                                          }
        95%  { left: 108vw;  top: 20%; opacity: 0.5;    transform: rotate(-5deg)  scale(0.9);  }
        100% { left: 115vw;  top: 18%; opacity: 0.5;    transform: rotate(-4deg)  scale(0.9);  }
      }
    `;
      document.head.appendChild(style);
      return;
    }

    // ── DESKTOP: cursor follow gold plane ──
    const plane = document.createElement('div');
    plane.id = 'premium-follow-plane';
    plane.innerHTML = '✈';
    plane.style.cssText = `
    position: fixed;
    pointer-events: none;
    z-index: 9000;
    font-size: 1.9rem;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%) rotate(0deg);
    opacity: 0;
    transition: opacity 0.4s ease;
    background: linear-gradient(135deg, #ffe8a3 0%, #c4956a 50%, #a57a52 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    filter: drop-shadow(0 0 10px rgba(196, 149, 106, 0.95))
            drop-shadow(0 0 22px rgba(196, 149, 106, 0.5));
    will-change: left, top, transform;
  `;
    document.body.appendChild(plane);

    // Gold sparkle star styles only
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
    .premium-gold-sparkle {
      position: fixed;
      pointer-events: none;
      z-index: 8998;
      background: linear-gradient(135deg, #ffe8a3, #c4956a);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      filter: drop-shadow(0 0 5px rgba(196, 149, 106, 1));
      animation: premiumSparkle 0.9s ease-out forwards;
      transform: translate(-50%, -50%);
    }

    .premium-gold-sparkle.size-sm { font-size: 0.5rem; }
    .premium-gold-sparkle.size-md { font-size: 0.75rem; }
    .premium-gold-sparkle.size-lg { font-size: 1rem; }

    @keyframes premiumSparkle {
      0%   { opacity: 1;   transform: translate(-50%, -50%) scale(1.2) rotate(0deg);   }
      40%  { opacity: 0.8; transform: translate(-50%, -50%) scale(1.6) rotate(120deg); }
      100% { opacity: 0;   transform: translate(-50%, -50%) scale(0)   rotate(260deg); }
    }
  `;
    document.head.appendChild(sparkleStyle);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let planeX = window.innerWidth / 2;
    let planeY = window.innerHeight / 2;
    let lastX = planeX;
    let lastY = planeY;
    let isVisible = false;
    let hideTimer;
    let trailFrame = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      clearTimeout(hideTimer);
      if (!isVisible) {
        plane.style.opacity = '1';
        isVisible = true;
      }
      hideTimer = setTimeout(() => {
        plane.style.opacity = '0';
        isVisible = false;
      }, 3000);
    });

    const stars = ['✦', '✧', '★', '✵', '✴'];

    function spawnSparkle(x, y, size) {
      const sparkle = document.createElement('div');
      sparkle.className = `premium-gold-sparkle size-${size}`;
      sparkle.innerHTML = stars[Math.floor(Math.random() * stars.length)];
      const offsetX = (Math.random() - 0.5) * 22;
      const offsetY = (Math.random() - 0.5) * 22;
      sparkle.style.left = `${x + offsetX}px`;
      sparkle.style.top = `${y + offsetY}px`;
      document.body.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 900);
    }

    function animate() {
      const ease = 0.07;
      planeX += (mouseX - planeX) * ease;
      planeY += (mouseY - planeY) * ease;

      const dx = planeX - lastX;
      const dy = planeY - lastY;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      const speed = Math.sqrt(dx * dx + dy * dy);

      if (speed > 0.3) {
        plane.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
      }

      plane.style.left = `${planeX}px`;
      plane.style.top = `${planeY}px`;

      trailFrame++;

      // Small stars — subtle
      if (isVisible && speed > 2.5 && trailFrame % 5 === 0) {
        spawnSparkle(planeX, planeY, 'sm');
      }

      // Medium stars — fast movement only
      if (isVisible && speed > 5 && trailFrame % 12 === 0) {
        spawnSparkle(planeX, planeY, 'md');
      }

      lastX = planeX;
      lastY = planeY;
      requestAnimationFrame(animate);
    }

    animate();
  })();
  // ===== EASTER EGG — Business Class =====
  (function initPremiumEasterEgg() {
    const logo = document.querySelector('.p-topbar-logo');
    if (!logo) return;

    let isActive = false;

    // Inject HTML
    const eggHTML = `
    <div id="prem-ee-overlay" style="
      position:fixed;inset:0;z-index:9998;pointer-events:none;
      background:rgba(0,0,0,0);
      backdrop-filter:blur(0px);
      transition:all 0.6s cubic-bezier(0.4,0,0.2,1);
    "></div>

    <div id="prem-ee-plane" style="
      position:fixed;font-size:2.5rem;z-index:9999;
      top:60%;left:-150px;pointer-events:none;display:none;
      background:linear-gradient(135deg,#ffe8a3 0%,#c4956a 50%,#a57a52 100%);
      -webkit-background-clip:text;-webkit-text-fill-color:transparent;
      background-clip:text;
      filter:drop-shadow(0 0 15px rgba(196,149,106,0.9)) drop-shadow(0 0 30px rgba(196,149,106,0.5));
      will-change:transform,left,top;
    ">✈</div>

    <div id="prem-ee-trail" style="
      position:fixed;top:0;left:0;width:100%;height:100%;
      pointer-events:none;z-index:9997;
    "></div>

    <div id="prem-ee-message" style="
      position:fixed;top:50%;left:50%;
      transform:translate(-50%,-50%) scale(0.5);
      z-index:9999;text-align:center;
      opacity:0;pointer-events:none;
      transition:all 0.5s cubic-bezier(0.34,1.56,0.64,1);
    ">
      <div id="prem-ee-icon" style="
        font-size:3.5rem;margin-bottom:1rem;
        display:inline-block;
        animation:premEggGlobe 6s linear infinite;
      ">🌍</div>
      <h2 style="
        font-family:'Playfair Display',serif;
        font-size:clamp(1.8rem,4vw,3rem);
        font-weight:800;
        background:linear-gradient(135deg,#ffe8a3,#c4956a,#a57a52);
        -webkit-background-clip:text;-webkit-text-fill-color:transparent;
        background-clip:text;margin-bottom:0.75rem;
      ">The World Awaits!</h2>
      <p style="font-size:1rem;color:rgba(255,255,255,0.7);margin-bottom:0.5rem;">
        Every great journey begins in Business Class ✨
      </p>
      <span style="
        font-family:'Playfair Display',serif;
        font-size:0.9rem;font-style:italic;
        color:#c4956a;opacity:0.85;
      ">— Smart Voyage Premium</span>
    </div>
  `;

    const wrapper = document.createElement('div');
    wrapper.id = 'prem-easter-egg';
    wrapper.style.display = 'none';
    wrapper.innerHTML = eggHTML;
    document.body.appendChild(wrapper);

    // Inject keyframes
    const style = document.createElement('style');
    style.textContent = `
    @keyframes premEggGlobe {
      0%   { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes premEggFly {
      0%   { left:-150px; top:65%; opacity:0; transform:rotate(-5deg) scale(0.6); }
      10%  { opacity:1; }
      28%  { left:22%; top:55%; transform:rotate(-10deg) scale(1.05); }
      50%  { left:45%; top:43%; transform:rotate(-10deg) scale(1.15); }
      72%  { left:68%; top:30%; transform:rotate(-8deg) scale(1.05); opacity:1; }
      88%  { opacity:0.6; }
      100% { left:115%; top:18%; opacity:0; transform:rotate(-4deg) scale(0.8); }
    }
    @keyframes premStarFall {
      0%   { opacity:1; transform:translateY(0) scale(1) rotate(0deg); }
      100% { opacity:0; transform:translateY(50px) scale(0) rotate(180deg); }
    }
    @keyframes premCloudFade {
      0%   { opacity:0.8; transform:scale(0.3) translateX(0); }
      40%  { opacity:0.5; transform:scale(1) translateX(-15px); }
      100% { opacity:0;   transform:scale(1.5) translateX(-40px); }
    }
  `;
    document.head.appendChild(style);

    const overlay = document.getElementById('prem-ee-overlay');
    const plane = document.getElementById('prem-ee-plane');
    const message = document.getElementById('prem-ee-message');
    const trail = document.getElementById('prem-ee-trail');

    logo.addEventListener('click', (e) => {
      e.preventDefault();
      if (!isActive) {
        isActive = true;
        triggerEgg();
      }
    });

    function triggerEgg() {
      wrapper.style.display = 'block';

      // Dim overlay
      setTimeout(() => {
        overlay.style.pointerEvents = 'all';
        overlay.style.background = 'rgba(0,0,0,0.75)';
        overlay.style.backdropFilter = 'blur(18px)';
      }, 50);

      // Fly plane
      setTimeout(() => {
        plane.style.display = 'block';
        plane.style.animation = 'premEggFly 3.2s cubic-bezier(0.45,0.05,0.55,0.95) forwards';
        spawnStars();
      }, 250);

      // Show message
      setTimeout(() => {
        message.style.opacity = '1';
        message.style.pointerEvents = 'all';
        message.style.transform = 'translate(-50%,-50%) scale(1)';
      }, 1900);

      overlay.addEventListener('click', dismissEgg);
      message.addEventListener('click', dismissEgg);
    }

    function dismissEgg() {
      message.style.opacity = '0';
      message.style.transform = 'translate(-50%,-50%) scale(0.5)';
      message.style.pointerEvents = 'none';
      overlay.style.background = 'rgba(0,0,0,0)';
      overlay.style.backdropFilter = 'blur(0px)';
      overlay.style.pointerEvents = 'none';
      plane.style.display = 'none';
      plane.style.animation = '';
      trail.innerHTML = '';

      setTimeout(() => {
        wrapper.style.display = 'none';
        isActive = false;
      }, 650);
    }

    function spawnStars() {
      const goldColors = ['#ffe8a3', '#c4956a', '#a57a52', '#fff3cc', '#e8c87a'];
      const starChars = ['✦', '✧', '★', '✵', '✴', '⋆'];

      // Gold star burst
      for (let i = 0; i < 28; i++) {
        setTimeout(() => {
          const star = document.createElement('div');
          const size = Math.random() * 10 + 4;
          star.style.cssText = `
          position:fixed;
          font-size:${size}px;
          color:${goldColors[Math.floor(Math.random() * goldColors.length)]};
          left:${Math.random() * 100}vw;
          top:${Math.random() * 65 + 10}vh;
          pointer-events:none;
          z-index:9997;
          filter:drop-shadow(0 0 6px rgba(196,149,106,0.9));
          animation:premStarFall ${Math.random() * 1.5 + 0.8}s ease-out forwards;
        `;
          star.innerHTML = starChars[Math.floor(Math.random() * starChars.length)];
          trail.appendChild(star);
        }, i * 70);
      }

      // Gold cloud puffs from plane tail
      const planeEl = document.getElementById('prem-ee-plane');
      let cloudCount = 0;
      const cloudInterval = setInterval(() => {
        if (cloudCount > 20) { clearInterval(cloudInterval); return; }
        const rect = planeEl.getBoundingClientRect();
        const cloud = document.createElement('div');
        const size = Math.random() * 24 + 14;
        const offsetY = (Math.random() - 0.5) * 12;
        cloud.style.cssText = `
        position:fixed;
        left:${rect.left + 8}px;
        top:${rect.top + rect.height / 2 + offsetY}px;
        width:${size}px;height:${size * 0.6}px;
        background:rgba(196,149,106,0.2);
        border-radius:50%;
        pointer-events:none;z-index:9996;
        filter:blur(5px);
        animation:premCloudFade ${Math.random() * 0.7 + 1}s ease-out forwards;
      `;
        trail.appendChild(cloud);
        cloudCount++;
      }, 130);
    }
  })();
  // ===== TRIP TYPE CUSTOM SELECT =====
  const tripSelect = document.getElementById('pf-trip-select');
  if (tripSelect) {
    const trigger = tripSelect.querySelector('.pf-select-trigger');
    const options = tripSelect.querySelectorAll('.pf-select-option');
    const label = document.getElementById('pf-trip-label');
    const hidden = document.getElementById('pf-trip-type');

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      tripSelect.classList.toggle('open');
      document.getElementById('pf-class-select')?.classList.remove('open');
    });

    options.forEach(opt => {
      opt.addEventListener('click', () => {
        options.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        label.textContent = opt.dataset.value;
        hidden.value = opt.dataset.value;
        tripSelect.classList.remove('open');
      });
    });

    document.addEventListener('click', () => tripSelect.classList.remove('open'));
  }

  // ===== PASSENGER + CLASS MODAL =====
  (function initPaxModal() {
    const trigger = document.getElementById('pf-class-select');
    const modal = document.getElementById('pax-modal');
    const backdrop = document.getElementById('pax-backdrop');
    const closeBtn = document.getElementById('pax-close');
    const applyBtn = document.getElementById('pax-apply');
    const errorEl = document.getElementById('pax-error');

    if (!trigger || !modal) return;

    const counts = { adults: 1, children: 0, infants: 0 };
    const limits = { adults: { min: 1, max: 9 }, children: { min: 0, max: 8 }, infants: { min: 0, max: 1 } };
    let selectedClass = 'Business';

    function updateLabel() {
      const total = counts.adults + counts.children + counts.infants;
      const label = document.getElementById('pf-class-label');
      if (label) label.textContent = `${selectedClass} · ${total} Traveler${total > 1 ? 's' : ''}`;
      document.getElementById('pf-class').value = selectedClass;
      document.getElementById('pf-travelers-count').value = total;
    }

    function renderCounts() {
      ['adults', 'children', 'infants'].forEach(type => {
        const numEl = document.getElementById(`count-${type}`);
        if (numEl) numEl.textContent = counts[type];

        const btns = modal.querySelectorAll(`.pax-btn[data-type="${type}"]`);
        btns.forEach(btn => {
          const dir = btn.dataset.dir;
          if (dir === '-') btn.disabled = counts[type] <= limits[type].min;
          if (dir === '+') btn.disabled = counts[type] >= limits[type].max;
        });
      });
    }

    function openModal() {
      backdrop.classList.add('open');
      modal.classList.add('open');
      errorEl.textContent = '';
    }

    function closeModal() {
      backdrop.classList.remove('open');
      modal.classList.remove('open');
    }

    trigger.querySelector('.pf-select-trigger').addEventListener('click', openModal);
    backdrop.addEventListener('click', closeModal);
    closeBtn.addEventListener('click', closeModal);

    // Counter buttons
    modal.querySelectorAll('.pax-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.type;
        const dir = btn.dataset.dir;
        errorEl.textContent = '';

        if (dir === '+') {
          if (counts[type] >= limits[type].max) {
            const maxMsgs = {
              adults: 'Maximum 9 adults allowed',
              children: 'Maximum 8 children allowed',
              infants: 'Maximum 1 infant allowed'
            };
            errorEl.textContent = maxMsgs[type];
            return;
          }
          // Total cap of 9
          const total = counts.adults + counts.children + counts.infants;
          if (total >= 9) {
            errorEl.textContent = 'Maximum 9 passengers total';
            return;
          }
          counts[type]++;
        } else {
          if (counts[type] <= limits[type].min) return;
          counts[type]--;
        }
        renderCounts();
      });
    });

    // Class selection
    modal.querySelectorAll('.pax-class-option').forEach(opt => {
      opt.addEventListener('click', () => {
        modal.querySelectorAll('.pax-class-option').forEach(o => {
          o.classList.remove('active');
          const chk = o.querySelector('.pax-check');
          if (chk) chk.remove();
        });
        opt.classList.add('active');
        selectedClass = opt.dataset.class;
        if (!opt.querySelector('.pax-check')) {
          const chk = document.createElement('span');
          chk.className = 'pax-check';
          chk.textContent = '✓';
          opt.appendChild(chk);
        }
      });
    });

    applyBtn.addEventListener('click', () => {
      updateLabel();
      closeModal();
    });

    renderCounts();
    updateLabel();
  })();

});
