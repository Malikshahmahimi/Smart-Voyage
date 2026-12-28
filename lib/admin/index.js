// Admin page: login, live leads table, lead details and panel switching (was the script in admin.html).
import { placeGlider, watchGlider } from './glider';

let started = false;

export function initAdminPage() {
  if (started) return;
  started = true;

  // Buttons that opened the website with inline onclick in the old page
  document.querySelectorAll('[data-open-site]').forEach(btn => btn.addEventListener('click', () => window.open('/', '_blank')));

  // ===== Admin Auth =====
  const TOKEN_KEY = 'sv_admin_token';
  let refreshTimer = null;

  function getToken() {
    const raw = sessionStorage.getItem(TOKEN_KEY);
    if (!raw) return null;
    const expiresAt = Number(raw.split('.')[0]);
    if (!expiresAt || Date.now() > expiresAt) {
      sessionStorage.removeItem(TOKEN_KEY);
      return null;
    }
    return raw;
  }

  function showLogin(message) {
    sessionStorage.removeItem(TOKEN_KEY);
    if (refreshTimer) { clearInterval(refreshTimer); refreshTimer = null; }
    document.documentElement.classList.remove('has-session');
    document.body.classList.add('locked');
    document.getElementById('login-overlay').classList.remove('hidden');
    document.getElementById('login-error').textContent = message || '';
    document.getElementById('login-password').value = '';
    const emailInput = document.getElementById('login-email');
    (emailInput.value ? document.getElementById('login-password') : emailInput).focus();
  }

  function unlockAdmin() {
    document.documentElement.classList.add('has-session');
    document.body.classList.remove('locked');
    document.getElementById('login-overlay').classList.add('hidden');
    requestAnimationFrame(() => placeGliders(false));
    loadLiveLeads();
    // Auto-refresh leads every 30s, only while the leads tab is on screen
    if (!refreshTimer) refreshTimer = setInterval(() => {
      if (document.visibilityState === 'visible' && document.getElementById('panel-leads-crm')?.classList.contains('active')) loadLiveLeads();
    }, 30000);
    // Load every tab's data in the background now, so opening a tab is instant
    window.dispatchEvent(new Event('sv-admin-ready'));
  }

  // fetch wrapper that sends the admin token and returns to the login screen on 401
  async function adminFetch(input, options = {}) {
    const token = getToken();
    if (!token) {
      showLogin('Your session has expired. Please log in again.');
      throw new Error('Not logged in');
    }
    const headers = Object.assign({}, options.headers, { Authorization: 'Bearer ' + token });
    const res = await fetch(input, Object.assign({}, options, { headers }));
    if (res.status === 401) {
      showLogin('Your session has expired. Please log in again.');
      throw new Error('Not logged in');
    }
    return res;
  }

  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('login-submit');
    const errEl = document.getElementById('login-error');
    btn.disabled = true;
    errEl.textContent = '';
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: document.getElementById('login-email').value,
          password: document.getElementById('login-password').value
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || 'Login failed');
      sessionStorage.setItem(TOKEN_KEY, data.token);
      unlockAdmin();
    } catch (err) {
      errEl.textContent = err.message;
    } finally {
      btn.disabled = false;
    }
  });

  // React panels report an expired session this way
  window.addEventListener('sv-admin-unauthorized', () => showLogin('Your session has expired. Please log in again.'));

  document.getElementById('btn-logout').addEventListener('click', (e) => {
    e.preventDefault();
    showLogin('');
  });

  // Escape customer-supplied text before inserting it into HTML
  function esc(val) {
    return String(val ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // ===== Admin Tabs & Panel Switcher =====
  const panels = document.querySelectorAll('.panel');
  const tabs = document.querySelectorAll('.tab');
  const sidebarLinks = document.querySelectorAll('.sidebar-link');

  // Glass pills that slide under the active item (lib/admin/glider.js)
  const gliderGroups = [document.querySelector('.sidebar-nav'), document.querySelector('.tabbar'), document.getElementById('pipeline-filters')];
  function placeGliders(animate = true) {
    gliderGroups.forEach(g => placeGlider(g, animate));
  }
  gliderGroups.forEach(watchGlider);

  function switchPanel(panelId) {
    panels.forEach(p => p.classList.remove('active'));
    tabs.forEach(t => t.classList.remove('active'));
    sidebarLinks.forEach(l => l.classList.remove('active'));
    const panel = document.getElementById('panel-' + panelId);
    if (panel) panel.classList.add('active');
    const tab = document.querySelector(`.tab[data-panel="${panelId}"]`);
    if (tab) tab.classList.add('active');
    const link = document.querySelector(`.sidebar-link[data-panel="${panelId}"]`);
    if (link) {
      link.classList.add('active');
      document.getElementById('page-title').textContent = link.dataset.title || '';
      document.getElementById('page-sub').textContent = link.dataset.sub || '';
    }
    const refresh = document.getElementById('btn-refresh-leads');
    if (refresh) refresh.hidden = panelId !== 'leads-crm';
    placeGliders();
    if (window.scrollY > 0) window.scrollTo(0, 0); // instant, like switching tabs in an iPhone app

    if (panelId === 'leads-crm') loadLiveLeads();
    // React panels (e.g. Monthly Offers) listen for this to refresh when opened
    window.dispatchEvent(new CustomEvent('sv-admin-panel', { detail: panelId }));
  }

  tabs.forEach(t => t.addEventListener('click', () => switchPanel(t.dataset.panel)));
  sidebarLinks.forEach(l => l.addEventListener('click', e => {
    e.preventDefault();
    switchPanel(l.dataset.panel);
  }));

  function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.className = 'toast ' + type;
    void toast.offsetWidth;
    toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function formatINR(val) {
    if (!val) return '₹0';
    return '₹' + Number(val).toLocaleString('en-IN');
  }

  // ===== LIVE LEADS CRM LOGIC =====
  let allLeads = [];
  let currentFilter = 'active'; // 'active' = everything except completed ("Old bookings")

  async function loadLiveLeads() {
    const tableBody = document.getElementById('leads-table-body');
    try {
      const res = await adminFetch('/api/admin/leads');
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Failed to fetch leads');

      allLeads = data.leads || [];

      // Update KPIs
      document.getElementById('kpi-total-leads').textContent = data.stats.totalLeads;
      document.getElementById('kpi-total-revenue').textContent = formatINR(data.stats.totalRevenue);
      document.getElementById('kpi-total-savings').textContent = formatINR(data.stats.totalSavingsGiven);
      document.getElementById('kpi-total-sedan').textContent = data.stats.sedanTransfers;

      // Update filter counts
      updateStatusCounts();

      // Render Table
      renderLeadsTable();
    } catch (err) {
      console.error('Failed to load leads:', err);
      if (tableBody) {
        tableBody.innerHTML = `<tr><td colspan="8" class="table-empty table-error">Could not load leads: ${esc(err.message)}</td></tr>`;
      }
    }
  }

  function updateStatusCounts() {
    const counts = { all: allLeads.length, new: 0, quoted: 0, ticketed: 0, sedan_dispatched: 0, completed: 0 };
    allLeads.forEach(l => {
      if (counts[l.status] !== undefined) counts[l.status]++;
    });
    document.getElementById('count-status-all').textContent = counts.all;
    document.getElementById('count-status-active').textContent = counts.all - counts.completed;
    document.getElementById('count-status-completed').textContent = counts.completed;
    document.getElementById('count-status-new').textContent = counts.new;
    document.getElementById('count-status-quoted').textContent = counts.quoted;
    document.getElementById('count-status-ticketed').textContent = counts.ticketed;
    document.getElementById('count-status-sedan').textContent = counts.sedan_dispatched;
  }

  function renderLeadsTable() {
    const tableBody = document.getElementById('leads-table-body');
    if (!tableBody) return;

    const filtered = allLeads.filter(l => currentFilter === 'all' || (currentFilter === 'active' ? l.status !== 'completed' : l.status === currentFilter));

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="8" class="table-empty">${currentFilter === 'completed' ? 'No old bookings yet. Bookings move here when you mark them Completed.' : 'No bookings in this view yet.'}</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered.map(lead => {
      const leadPax = (lead.passengers && lead.passengers[0]) || {};
      const flight = lead.flight || {};
      const sedan = lead.sedanTransfer || {};
      const wholesaleVal = flight.finalTotal || flight.totalWholesale || (flight.pricePerPax * (lead.passengers?.length || 1));
      const waPhone = (leadPax.phone || '917738836277').replace(/[^0-9]/g, '');
      const waMsg = encodeURIComponent(`Hi ${leadPax.title || ''} ${leadPax.firstName || ''}, this is Smart Voyage VIP Concierge regarding your booking reference ${lead.pnr} for ${flight.airline || ''} (${flight.from} → ${flight.to}). Your negotiated wholesale fare is confirmed at ${formatINR(wholesaleVal)} with complimentary ${sedan.vehicleClass || 'Sedan'} transfer. Let me know if you would like me to issue your tickets.`);

      return `
        <tr>
          <td><span class="lead-pnr">${esc(lead.pnr)}</span></td>
          <td>
            <div class="lead-person">
              <span class="lead-avatar">${esc(((leadPax.firstName || 'T').charAt(0) + (leadPax.lastName || '').charAt(0)).toUpperCase())}</span>
              <div>
                <div class="lead-name">${esc(leadPax.title)} ${esc(leadPax.firstName || 'Traveler')} ${esc(leadPax.lastName)}</div>
                <div class="lead-contact">${esc(leadPax.phone || 'No phone')} · ${esc(leadPax.email || 'No email')}</div>
              </div>
            </div>
          </td>
          <td>
            <div class="lead-route">${esc(flight.fromCity || flight.from || 'BOM')} ➔ ${esc(flight.toCity || flight.to || 'LHR')}</div>
            <div class="lead-flight-sub">${esc(flight.airline || 'Emirates')} ${esc(flight.flightNumber)} (${esc(flight.departDate || 'Direct')})</div>
          </td>
          <td>
            <strong>${esc(flight.tier || flight.cabinClass || 'Business')}</strong>
            <div class="lead-flight-sub">${(lead.passengers && lead.passengers.length) || 1} Passenger(s)</div>
          </td>
          <td><span class="lead-price">${formatINR(wholesaleVal)}</span></td>
          <td>
            <span class="lead-sedan-tag">${esc(sedan.vehicleClass || 'Mercedes E-Class')}</span>
          </td>
          <td>
            <select class="status-select ${esc(lead.status)}" data-lead-id="${esc(lead.id)}">
              <option value="new" ${lead.status === 'new' ? 'selected' : ''}>New Inbound</option>
              <option value="quoted" ${lead.status === 'quoted' ? 'selected' : ''}>Quoted</option>
              <option value="ticketed" ${lead.status === 'ticketed' ? 'selected' : ''}>Ticket Issued</option>
              <option value="sedan_dispatched" ${lead.status === 'sedan_dispatched' ? 'selected' : ''}>Sedan Dispatched</option>
              <option value="completed" ${lead.status === 'completed' ? 'selected' : ''}>Completed</option>
            </select>
          </td>
          <td>
            <div class="btn-action-group">
              <a href="https://wa.me/${waPhone}?text=${waMsg}" target="_blank" rel="noopener" class="btn-wa-action" title="Send a WhatsApp quote">WhatsApp</a>
              <button class="btn-view-action" data-lead-id="${esc(lead.id)}">Details</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    // Bind status changes
    tableBody.querySelectorAll('.status-select').forEach(sel => {
      sel.addEventListener('change', async () => {
        const leadId = sel.dataset.leadId;
        const newStatus = sel.value;
        sel.className = `status-select ${newStatus}`;
        try {
          const res = await adminFetch(`/api/admin/leads/${encodeURIComponent(leadId)}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
          });
          const data = await res.json();
          if (data.success) {
            showToast(newStatus === 'completed' ? `Booking ${leadId} completed. Moved to Old bookings.` : `Booking ${leadId} updated to “${sel.selectedOptions[0].text}”.`);
            loadLiveLeads();
          } else {
            showToast('Update failed: ' + (data.error || 'Unknown error'), 'error');
          }
        } catch (e) {
          showToast('Update failed: ' + e.message, 'error');
        }
      });
    });

    // Bind View Details
    tableBody.querySelectorAll('.btn-view-action').forEach(btn => {
      btn.addEventListener('click', () => {
        const leadId = btn.dataset.leadId;
        const lead = allLeads.find(l => l.id === leadId);
        if (lead) openLeadDetails(lead);
      });
    });
  }

  // Lead Filter Pills
  const leadPills = document.querySelectorAll('#pipeline-filters .lead-pill');
  leadPills.forEach(pill => {
    pill.addEventListener('click', () => {
      leadPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      placeGlider(pill.parentElement);
      currentFilter = pill.dataset.status;
      renderLeadsTable();
    });
  });

  // Refresh button
  document.getElementById('btn-refresh-leads')?.addEventListener('click', () => {
    loadLiveLeads();
    showToast('Leads refreshed!');
  });

  // Lead Details Modal
  const detailModal = document.getElementById('detail-modal');
  const detailBackdrop = document.getElementById('detail-modal-backdrop');
  const dmClose = document.getElementById('dm-close');

  function openLeadDetails(lead) {
    document.getElementById('dm-pnr').textContent = lead.pnr;
    const dmBody = document.getElementById('dm-body');
    const flight = lead.flight || {};
    const sedan = lead.sedanTransfer || {};

    const paxHtml = (lead.passengers || []).map((p, i) => `
      <div class="dm-box">
        <strong class="dm-box-title">Passenger ${i + 1} · ${esc(p.title)} ${esc(p.firstName)} ${esc(p.lastName)}</strong>
        <div class="dm-kv"><span>Date of birth</span>${esc(p.dob || '—')}</div>
        <div class="dm-kv"><span>Nationality</span>${esc(p.nationality || 'Indian')}</div>
        <div class="dm-kv"><span>Passport</span><b>${esc(p.passportNo || '—')}</b>&nbsp;· expires ${esc(p.passportExpiry || '—')}</div>
        ${p.frequentFlyer ? `<div class="dm-kv"><span>Frequent flyer</span>${esc(p.frequentFlyer)}</div>` : ''}
        ${p.email ? `<div class="dm-kv"><span>Contact</span>${esc(p.email)} · ${esc(p.phone)}</div>` : ''}
      </div>
    `).join('');

    dmBody.innerHTML = `
      <div class="dm-grid">
        <div class="dm-stat"><span>Flight</span>${esc(flight.airline)} ${esc(flight.flightNumber)}<small>${esc(flight.from)} → ${esc(flight.to)}</small></div>
        <div class="dm-stat"><span>Cabin</span>${esc(flight.tier || 'Business Class')}</div>
        <div class="dm-stat"><span>Dates</span>${esc(flight.departDate || '—')}${flight.returnDate ? `<small>Return ${esc(flight.returnDate)}</small>` : ''}</div>
        <div class="dm-stat"><span>Fare</span><b class="dm-green">${formatINR(flight.finalTotal || flight.totalWholesale)}</b></div>
      </div>

      <h4 class="dm-h4">Travellers</h4>
      ${paxHtml}

      <h4 class="dm-h4">Sedan transfer</h4>
      <div class="dm-box">
        <div class="dm-kv"><span>Vehicle</span>${esc(sedan.vehicleClass || 'Mercedes-Benz E-Class')}</div>
        <div class="dm-kv"><span>Pickup</span>${esc(sedan.pickupDate || flight.departDate)} at ${esc(sedan.pickupTime || '01:30')}</div>
        <div class="dm-kv"><span>Address</span>${esc(sedan.pickupAddress || 'None provided')}</div>
        <div class="dm-kv"><span>Luggage</span>${esc(sedan.luggageCount || 2)} bags</div>
        <div class="dm-kv"><span>Instructions</span>${esc(sedan.specialInstructions || 'None')}</div>
      </div>

      <div class="dm-actions">
        <button class="btn btn-gold" id="btn-dm-status-toggle">Mark as ticket issued</button>
      </div>
    `;

    document.getElementById('btn-dm-status-toggle')?.addEventListener('click', async () => {
      try {
        await adminFetch(`/api/admin/leads/${encodeURIComponent(lead.id)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'ticketed' })
        });
      } catch (e) {
        return; // adminFetch already sent the user back to login
      }
      showToast('Status updated to Ticket Issued!');
      closeLeadDetails();
      loadLiveLeads();
    });

    detailBackdrop?.classList.add('active');
    detailModal?.classList.add('active');
  }

  function closeLeadDetails() {
    detailBackdrop?.classList.remove('active');
    detailModal?.classList.remove('active');
  }

  dmClose?.addEventListener('click', closeLeadDetails);
  detailBackdrop?.addEventListener('click', closeLeadDetails);

  // Initial Load: unlock if a valid session token exists, otherwise ask for email and password
  if (getToken()) unlockAdmin();
  else showLogin('');
}
