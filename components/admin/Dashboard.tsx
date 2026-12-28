import OffersManager from './OffersManager';
import DestinationsManager from './DestinationsManager';
import DealsManager from './DealsManager';
import QuoteRequests from './QuoteRequests';
import { Icon, NAV } from './Sidebar';

export default function Dashboard() {
  return (
    <div className="main">
      <header className="main-header">
        <div>
          <div className="main-eyebrow" id="page-eyebrow">Smart Voyage · Admin</div>
          <h1 className="main-title" id="page-title">{NAV[0].title}</h1>
          <p className="main-sub" id="page-sub">{NAV[0].sub}</p>
        </div>
        <div className="main-header-actions">
          <button className="btn btn-outline" id="btn-refresh-leads">
            <Icon size={16}><path d="M20 11a8 8 0 10-2.3 5.7M20 4v7h-7" /></Icon>
            Refresh
          </button>
          <button className="btn btn-gold" data-open-site="">
            <Icon size={16}><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></Icon>
            View website
          </button>
        </div>
      </header>

      {/* Phone: floating tab bar at the bottom (desktop uses the sidebar) */}
      <nav className="tabbar glass" aria-label="Admin sections">
        <span className="tab-glider" aria-hidden="true" />
        {NAV.map((n, i) => (
          <button key={n.id} className={i === 0 ? 'tab active' : 'tab'} data-panel={n.id}>
            <Icon size={20}>{n.icon}</Icon>
            <span>{n.short}</span>
          </button>
        ))}
      </nav>

      <div className="panel active" id="panel-leads-crm">
        <div className="kpi-grid">
          <div className="kpi-card glass">
            <div className="kpi-label">Total leads</div>
            <div className="kpi-val" id="kpi-total-leads">0</div>
            <div className="kpi-sub">Enquiries and bookings</div>
          </div>
          <div className="kpi-card glass">
            <div className="kpi-label">Pipeline value</div>
            <div className="kpi-val gold" id="kpi-total-revenue">₹0</div>
            <div className="kpi-sub">Quoted fares, all leads</div>
          </div>
          <div className="kpi-card glass">
            <div className="kpi-label">Savings given</div>
            <div className="kpi-val green" id="kpi-total-savings">₹0</div>
            <div className="kpi-sub">Compared with retail fares</div>
          </div>
          <div className="kpi-card glass">
            <div className="kpi-label">Sedan pickups</div>
            <div className="kpi-val" id="kpi-total-sedan">0</div>
            <div className="kpi-sub">Airport chauffeurs booked</div>
          </div>
        </div>
        <QuoteRequests />
        <div className="card">
          <div className="card-title">
            <span>Booking pipeline</span>
            <span className="badge live-badge" id="crm-active-count"><i />Live</span>
          </div>
          <div className="lead-filter-bar" id="pipeline-filters">
            <span className="pill-glider" aria-hidden="true" />
            <button className="lead-pill active" data-status="active">Active <span id="count-status-active">0</span></button>
            <button className="lead-pill" data-status="new">New <span id="count-status-new">0</span></button>
            <button className="lead-pill" data-status="quoted">Quoted <span id="count-status-quoted">0</span></button>
            <button className="lead-pill" data-status="ticketed">Ticketed <span id="count-status-ticketed">0</span></button>
            <button className="lead-pill" data-status="sedan_dispatched">Sedan sent <span id="count-status-sedan">0</span></button>
            <button className="lead-pill" data-status="completed">Old bookings <span id="count-status-completed">0</span></button>
            <button className="lead-pill" data-status="all">All <span id="count-status-all">0</span></button>
          </div>
          <div className="table-responsive">
            <table className="leads-table">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Passenger</th>
                  <th>Route</th>
                  <th>Cabin &amp; pax</th>
                  <th>Value</th>
                  <th>Sedan</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody id="leads-table-body">
                <tr>
                  <td colSpan={8} className="table-empty">Loading leads…</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="panel" id="panel-monthly-offers">
        <OffersManager />
      </div>
      <div className="panel" id="panel-economy-deals">
        <DealsManager kind="economy" />
      </div>
      <div className="panel" id="panel-business-deals">
        <DealsManager kind="business" />
      </div>
      <div className="panel" id="panel-premium-destinations">
        <DestinationsManager />
      </div>
    </div>
  );
}
