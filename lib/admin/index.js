// Admin page: login, live leads table, lead details and panel switching (was the script in admin.html).

let started = false;

export function initAdminPage() {
  if (started) return;
  started = true;

  // Buttons that opened the website with inline onclick in the old page
  document.querySelectorAll('[data-open-site]').forEach(btn => btn.addEventListener('click', () => window.open('/', '_blank')));
  document.addEventListener('click', e => {
    const btn = e.target instanceof Element ? e.target.closest('[data-remove-deal]') : null;
    if (btn) btn.closest('.deal-item')?.remove();
  });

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
    document.body.classList.add('locked');
    document.getElementById('login-overlay').classList.remove('hidden');
    document.getElementById('login-error').textContent = message || '';
    document.getElementById('login-password').value = '';
    const emailInput = document.getElementById('login-email');
    (emailInput.value ? document.getElementById('login-password') : emailInput).focus();
  }

  function unlockAdmin() {
    document.body.classList.remove('locked');
    document.getElementById('login-overlay').classList.add('hidden');
    loadLiveLeads();
    if (!refreshTimer) refreshTimer = setInterval(loadLiveLeads, 30000); // Auto-refresh leads every 30s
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

  function switchPanel(panelId) {
    panels.forEach(p => p.classList.remove('active'));
    tabs.forEach(t => t.classList.remove('active'));
    sidebarLinks.forEach(l => l.classList.remove('active'));
    const panel = document.getElementById('panel-' + panelId);
    if (panel) panel.classList.add('active');
    const tab = document.querySelector(`.tab[data-panel="${panelId}"]`);
    if (tab) tab.classList.add('active');
    const link = document.querySelector(`.sidebar-link[data-panel="${panelId}"]`);
    if (link) link.classList.add('active');

    if (panelId === 'leads-crm') loadLiveLeads();
  }

  tabs.forEach(t => t.addEventListener('click', () => switchPanel(t.dataset.panel)));
  sidebarLinks.forEach(l => l.addEventListener('click', e => {
    e.preventDefault();
    switchPanel(l.dataset.panel);
  }));

  function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = (type === 'success' ? '✓ ' : '⚠ ') + msg;
    toast.className = 'toast show ' + type;
    setTimeout(() => toast.classList.remove('show'), 2500);
  }

  function formatINR(val) {
    if (!val) return '₹0';
    return '₹' + Number(val).toLocaleString('en-IN');
  }

  // ===== LIVE LEADS CRM LOGIC =====
  let allLeads = [];
  let currentFilter = 'all';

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
        tableBody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:24px; color:#f87171;">Error connecting to API server: ${esc(err.message)}</td></tr>`;
      }
    }
  }

  function updateStatusCounts() {
    const counts = { all: allLeads.length, new: 0, quoted: 0, ticketed: 0, sedan_dispatched: 0 };
    allLeads.forEach(l => {
      if (counts[l.status] !== undefined) counts[l.status]++;
    });
    document.getElementById('count-status-all').textContent = counts.all;
    document.getElementById('count-status-new').textContent = counts.new;
    document.getElementById('count-status-quoted').textContent = counts.quoted;
    document.getElementById('count-status-ticketed').textContent = counts.ticketed;
    document.getElementById('count-status-sedan').textContent = counts.sedan_dispatched;
  }

  function renderLeadsTable() {
    const tableBody = document.getElementById('leads-table-body');
    if (!tableBody) return;

    const filtered = currentFilter === 'all' ? allLeads : allLeads.filter(l => l.status === currentFilter);

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:30px; color:#888;">No leads found in this view.</td></tr>`;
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
            <div class="lead-name">${esc(leadPax.title)} ${esc(leadPax.firstName || 'Traveler')} ${esc(leadPax.lastName)}</div>
            <div class="lead-contact">📞 ${esc(leadPax.phone || 'N/A')} · ✉ ${esc(leadPax.email || 'N/A')}</div>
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
            <span class="lead-sedan-tag">🚘 ${esc(sedan.vehicleClass || 'Mercedes E-Class')}</span>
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
              <a href="https://wa.me/${waPhone}?text=${waMsg}" target="_blank" rel="noopener" class="btn-wa-action" title="Send WhatsApp Quote">💬 Quote</a>
              <button class="btn-view-action" data-lead-id="${esc(lead.id)}">🔍 Details</button>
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
            showToast(`Lead ${leadId} updated to "${newStatus}"!`);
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
  document.querySelectorAll('.lead-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.lead-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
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
      <div style="background:#1c202d; padding:14px; border-radius:8px; margin-bottom:10px; font-size:13px;">
        <strong style="color:var(--gold);">Passenger ${i+1}: ${esc(p.title)} ${esc(p.firstName)} ${esc(p.lastName)}</strong><br>
        DOB: ${esc(p.dob || 'N/A')} | Nationality: ${esc(p.nationality || 'Indian')}<br>
        Passport No: <strong style="color:#fff;">${esc(p.passportNo || 'N/A')}</strong> (Expires: ${esc(p.passportExpiry || 'N/A')})<br>
        ${p.frequentFlyer ? `FFP: ${esc(p.frequentFlyer)}<br>` : ''}
        ${p.email ? `Email: ${esc(p.email)} | Phone: ${esc(p.phone)}` : ''}
      </div>
    `).join('');

    dmBody.innerHTML = `
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px; font-size:13.5px;">
        <div><strong style="color:var(--text-sec);">Flight:</strong> ${esc(flight.airline)} ${esc(flight.flightNumber)} (${esc(flight.from)} → ${esc(flight.to)})</div>
        <div><strong style="color:var(--text-sec);">Cabin Tier:</strong> ${esc(flight.tier || 'Business Class')}</div>
        <div><strong style="color:var(--text-sec);">Dates:</strong> Depart: ${esc(flight.departDate || 'N/A')} ${flight.returnDate ? `| Return: ${esc(flight.returnDate)}` : ''}</div>
        <div><strong style="color:var(--text-sec);">Wholesale Fare:</strong> <span style="color:var(--success); font-weight:700;">${formatINR(flight.finalTotal || flight.totalWholesale)}</span></div>
      </div>

      <h4 style="font-size:14px; margin-bottom:10px; color:#fff;">Travelers Information:</h4>
      ${paxHtml}

      <h4 style="font-size:14px; margin:16px 0 8px; color:#fff;">Chauffeur Sedan Transfer Details:</h4>
      <div style="background:#1c202d; padding:14px; border-radius:8px; font-size:13px; line-height:1.5;">
        <strong>Vehicle:</strong> ${esc(sedan.vehicleClass || 'Mercedes-Benz E-Class')}<br>
        <strong>Pickup Time:</strong> ${esc(sedan.pickupDate || flight.departDate)} at ${esc(sedan.pickupTime || '01:30')}<br>
        <strong>Doorstep Address:</strong> ${esc(sedan.pickupAddress || 'None provided')}<br>
        <strong>Luggage Count:</strong> ${esc(sedan.luggageCount || 2)} bags<br>
        <strong>Special Instructions:</strong> ${esc(sedan.specialInstructions || 'None')}
      </div>

      <div style="margin-top:20px; text-align:right;">
        <button class="btn btn-gold" id="btn-dm-status-toggle">Mark as Ticket Issued</button>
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
