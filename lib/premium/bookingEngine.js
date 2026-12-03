// Manage Booking: look up a booking by reference + phone and show its e-ticket.
// (The old invented flight-search results and booking wizard were removed; searches now send a
// quote request — see lib/premium/quoteRequest.js.)
import { closeMobileNav } from './mobileNav';

export function initBookingEngine() {
  function formatINR(val) {
    if (!val) return '₹0';
    return '₹' + Number(val).toLocaleString('en-IN');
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

      if (data.success && data.request) { renderRequestStatus(data.request); return; }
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

  // Booking requests made through the online checkout: show where the request stands
  function renderRequestStatus(r) {
    const searchView = document.getElementById('manage-search-view');
    const ticketView = document.getElementById('manage-ticket-view');
    const cardEl = document.getElementById('eticket-printable-card');
    if (!cardEl) return;
    const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const STATUS = {
      new: ['Request received', 'An agent will call you within 30 minutes to confirm fares and seats.'],
      contacted: ['Agent in touch', 'Your agent has contacted you. Reply on WhatsApp or call back any time.'],
      quoted: ['Fares sent', 'We have sent you fares. Tell your agent which one to book.'],
      booked: ['Booked', 'Your booking is confirmed. Your agent will share the e-ticket.'],
      lost: ['Closed', 'This request is closed. Make a new booking any time.'],
    };
    const [title, note] = r.submitted ? (STATUS[r.status] || STATUS.new) : ['Not finished', 'This booking was not submitted. Open Book now to finish it.'];
    const when = r.created_at ? new Date(r.created_at).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : '';
    const row = (k, v) => (v ? `<div class="sv-eticket-meta-item"><label>${esc(k)}</label><div>${esc(v)}</div></div>` : '');
    cardEl.innerHTML = `
      <div class="sv-eticket-topbar">
        <div class="sv-eticket-top-brand">SMART<span>VOYAGE</span> · BOOKING REQUEST</div>
        <div class="sv-eticket-status-badge">${esc(title.toUpperCase())}</div>
      </div>
      <div class="sv-eticket-body">
        <div class="sv-eticket-flight-hero">
          <div>
            <div class="sv-eticket-city-big">${esc(r.trip || 'Your trip')}</div>
            <div class="sv-eticket-city-sub">${esc(note)}</div>
          </div>
        </div>
        <div class="sv-eticket-meta-grid">
          ${row('Reference', r.ref)}${row('Name', r.name)}${row('Cabin', r.cabin)}${row('Travellers', r.travellers)}
          ${row('Departure', r.depart)}${row('Arrival', r.arrival)}${row('Return', r.ret)}${row('Requested', when)}
        </div>
      </div>`;
    if (searchView) searchView.style.display = 'none';
    if (ticketView) ticketView.style.display = 'block';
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
        <div class="sv-eticket-status-badge">${statusText}</div>
      </div>

      <!-- Ticket Body -->
      <div class="sv-eticket-body">
        <!-- Flight Hero -->
        <div class="sv-eticket-flight-hero">
          <div>
            <div class="sv-eticket-city-big">${b.flight.fromCity} (${b.flight.from})</div>
            <div class="sv-eticket-city-sub">Depart: ${b.flight.departDate || 'Flexible'} · ${b.flight.departTime || '04:30'}</div>
          </div>
          <div style="text-align:center; color:#c4956a;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div>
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
              <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17h14M3 17v-4l2-5a2 2 0 0 1 1.9-1.4h10.2A2 2 0 0 1 19 8l2 5v4"/><path d="M3 13h18"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg></span>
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
