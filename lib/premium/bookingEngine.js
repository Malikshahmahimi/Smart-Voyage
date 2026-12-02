// Flight search results, booking wizard and Manage Booking (PNR lookup + e-ticket).
import { closeMobileNav } from './mobileNav';

export function initBookingEngine() {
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
}
