export default function FlightResults() {
  return (
    <section className="p-flight-results-section" id="flight-results-view" style={{ display: "none" }}>
      <div className="container">
        <div className="p-results-header">
          <div className="p-results-title-group">
            <div className="p-results-eyebrow">
              <span className="sv-pulse-dot" />
              UNPUBLISHED WHOLESALE FARES FOUND
            </div>
            <h2 className="p-results-main-title" id="results-route-title">Mumbai (BOM) → London (LHR)</h2>
            <p className="p-results-subtitle" id="results-meta-subtitle">
              Business Class · 1 Traveler · Guaranteed Chauffeur Sedan Included
            </p>
          </div>
          <div className="p-results-header-actions">
            <button className="p-btn-modify-search" id="btn-modify-search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              <span>Modify Search</span>
            </button>
          </div>
        </div>
        <div className="p-results-filter-bar">
          <div className="p-filter-pills" id="airline-filter-pills">
            <button className="p-filter-pill active" data-airline="all">
              All Airlines (
              <span id="pill-count-all">0</span>
              )
            </button>
          </div>
          <div className="p-filter-sort-wrap">
            <label htmlFor="results-sort-select">Sort by:</label>
            <select id="results-sort-select" className="p-filter-select">
              <option value="price-asc">Wholesale Price: Lowest First</option>
              <option value="savings-desc">Maximum Savings (%)</option>
              <option value="duration-asc">Fastest Flight Time</option>
            </select>
          </div>
        </div>
        <div className="p-results-guarantee-banner">
          <div className="p-guarantee-badge">🚘 COMPLIMENTARY LUXURY SEDAN</div>
          <div className="p-guarantee-text">
            {"Every Business & First Class booking includes "}
            <strong>private chauffeur airport pickup & drop</strong>
            {" (Mercedes E-Class / BMW 5-Series) + full "}
            <strong>VIP Lounge Access</strong>
            .
          </div>
        </div>
        <div className="p-results-list" id="flight-results-list" />
      </div>
    </section>
  );
}
