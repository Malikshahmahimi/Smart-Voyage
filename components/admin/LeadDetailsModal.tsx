export default function LeadDetailsModal() {
  return (
    <>
      <div className="modal-backdrop" id="detail-modal-backdrop" />
      <div className="detail-modal glass" id="detail-modal" role="dialog" aria-modal="true" aria-labelledby="dm-heading">
        <div className="sheet-grabber" aria-hidden="true" />
        <div className="modal-header">
          <div>
            <div className="main-eyebrow">Booking details</div>
            <h3 id="dm-heading"><span id="dm-pnr" /></h3>
          </div>
          <button className="modal-close" id="dm-close" aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <div id="dm-body" />
      </div>
    </>
  );
}
