export default function Dashboard() {
  return (
    <div className="main">
      <div className="main-header">
        <div className="main-title">
          {"Admin "}
          <span>Command Center</span>
        </div>
        <div className="main-header-actions">
          <button className="btn btn-outline" id="btn-refresh-leads">🔄 Refresh Leads</button>
          <button className="btn btn-gold" data-open-site="">👁 View Live Website</button>
        </div>
      </div>
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">Total Inbound Leads</div>
          <div className="kpi-val" id="kpi-total-leads">0</div>
          <div className="kpi-sub">Verified inquiries</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Pipeline Wholesale Volume</div>
          <div className="kpi-val gold" id="kpi-total-revenue">₹0</div>
          <div className="kpi-sub">Negotiated consolidator fares</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Wholesale Savings Provided</div>
          <div className="kpi-val green" id="kpi-total-savings">₹0</div>
          <div className="kpi-sub">Compared to retail GDS</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Luxury Sedans Scheduled</div>
          <div className="kpi-val" id="kpi-total-sedan">0</div>
          <div className="kpi-sub">Private airport chauffeurs</div>
        </div>
      </div>
      <div className="tabs">
        <button className="tab active" data-panel="leads-crm">🎯 Live Leads CRM</button>
        <button className="tab" data-panel="premium-content">Premium Page Content</button>
        <button className="tab" data-panel="economy-deals">Economy Deals</button>
        <button className="tab" data-panel="premium-destinations">Destinations</button>
        <button className="tab" data-panel="settings">Settings</button>
      </div>
      <div className="panel active" id="panel-leads-crm">
        <div className="card">
          <div className="card-title">
            <span>Inbound Booking Pipeline</span>
            <span className="badge" id="crm-active-count">Live</span>
          </div>
          <div className="lead-filter-bar">
            <button className="lead-pill active" data-status="all">
              All Leads (
              <span id="count-status-all">0</span>
              )
            </button>
            <button className="lead-pill" data-status="new">
              New Inbound (
              <span id="count-status-new">0</span>
              )
            </button>
            <button className="lead-pill" data-status="quoted">
              Quoted (
              <span id="count-status-quoted">0</span>
              )
            </button>
            <button className="lead-pill" data-status="ticketed">
              Ticket Issued (
              <span id="count-status-ticketed">0</span>
              )
            </button>
            <button className="lead-pill" data-status="sedan_dispatched">
              Sedan Dispatched (
              <span id="count-status-sedan">0</span>
              )
            </button>
          </div>
          <div className="table-responsive">
            <table className="leads-table">
              <thead>
                <tr>
                  <th>PNR</th>
                  <th>Lead Passenger</th>
                  <th>Flight Corridor</th>
                  <th>Class & Pax</th>
                  <th>Wholesale Value</th>
                  <th>Luxury Sedan</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody id="leads-table-body">
                <tr>
                  <td colSpan={8} style={{ textAlign: "center", padding: "30px", color: "#888" }}>Loading live leads...</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="panel" id="panel-premium-content">
        <div className="card">
          <div className="card-title">
            Hero Section
            <span className="badge">Premium</span>
          </div>
          <div className="form-row full">
            <div className="form-group">
              <label className="form-label">Headline</label>
              <input type="text" className="form-input" id="adm-hero-headline" defaultValue="Experience Flight, Reimagined." />
            </div>
          </div>
          <div className="form-row full">
            <div className="form-group">
              <label className="form-label">Subheadline</label>
              <textarea className="form-input" id="adm-hero-sub" defaultValue="Exclusive Business & First Class deals curated for discerning travellers. Luxury is not a privilege — it's a standard." />
            </div>
          </div>
        </div>
        <div className="btn-row">
          <button className="btn btn-gold" id="save-premium">💾 Save Changes</button>
          <button className="btn btn-outline" data-open-site="">👁 Preview</button>
        </div>
      </div>
      {" "}
      <div className="panel" id="panel-economy-deals">
        <div className="card">
          <div className="card-title">
            Economy Flight Deals
            <span className="badge">Economy Page</span>
          </div>
          <div id="adm-deals-list">
            <div className="deal-item" data-deal="0">
              <div>
                <input type="text" className="form-input adm-deal-route" defaultValue="Mumbai → Dubai" style={{ width: "100%" }} />
              </div>
              <div>
                <input type="text" className="form-input adm-deal-price" defaultValue="₹9,999" style={{ width: "100%" }} />
              </div>
              <div>
                <input type="text" className="form-input adm-deal-badge" defaultValue="Hot Deal" style={{ width: "100%" }} />
              </div>
              <div className="deal-actions">
                <button className="btn btn-danger btn-sm" data-remove-deal="">✕</button>
              </div>
            </div>
          </div>
        </div>
        <div className="btn-row">
          <button className="btn btn-gold" id="save-economy">💾 Save Deals</button>
        </div>
      </div>
      {" "}
      <div className="panel" id="panel-premium-destinations">
        <div className="card">
          <div className="card-title">
            Premium Destinations
            <span className="badge">Premium Page</span>
          </div>
          <div id="adm-dest-list">
            <div className="form-row" data-dest="0">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input type="text" className="form-input adm-dest-name" defaultValue="Singapore" />
              </div>
              <div className="form-group">
                <label className="form-label">Price</label>
                <input type="text" className="form-input adm-dest-price" defaultValue="₹42,999" />
              </div>
            </div>
          </div>
        </div>
        <div className="btn-row">
          <button className="btn btn-gold" id="save-destinations">💾 Save Destinations</button>
        </div>
      </div>
      {" "}
      <div className="panel" id="panel-settings">
        <div className="card">
          <div className="card-title">WhatsApp & Concierge Configuration</div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">WhatsApp Number (with country code, no +)</label>
              <input type="text" className="form-input" id="adm-wa-number" defaultValue="917738836277" />
            </div>
            <div className="form-group">
              <label className="form-label">Default Message</label>
              <input type="text" className="form-input" id="adm-wa-message" defaultValue="Hi Smart Voyage, I'd like to book a premium flight." />
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-title">Data Management</div>
          <div className="btn-row">
            <button className="btn btn-gold" id="save-settings">💾 Save Settings</button>
            <button className="btn btn-danger" id="reset-data">🗑 Reset All to Defaults</button>
            <button className="btn btn-outline" id="export-data">📤 Export Data</button>
          </div>
        </div>
      </div>
    </div>
  );
}
