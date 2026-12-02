export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        SMART
        <span>VOYAGE</span>
        {" "}
        <span className="sidebar-badge">v2.0 CRM</span>
      </div>
      <nav className="sidebar-nav">
        <a href="#" className="sidebar-link active" data-panel="leads-crm">🎯 Live Leads & Bookings</a>
        <a href="#" className="sidebar-link" data-panel="premium-content">✈ Premium Content</a>
        <a href="#" className="sidebar-link" data-panel="economy-deals">💰 Economy Deals</a>
        <a href="#" className="sidebar-link" data-panel="premium-destinations">🗺 Destinations</a>
        <a href="#" className="sidebar-link" data-panel="settings">⚙ Settings</a>
      </nav>
      <div className="sidebar-back">
        <a href="/">← Back to Website</a>
        <a href="#" id="btn-logout" style={{ marginTop: "10px" }}>⎋ Log out</a>
      </div>
    </aside>
  );
}
