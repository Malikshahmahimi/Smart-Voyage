export default function LeadDetailsModal() {
  return (
    <>
      <div className="modal-backdrop" id="detail-modal-backdrop" />
      <div className="detail-modal" id="detail-modal">
        <div className="modal-header">
          <h3 style={{ fontSize: "18px", fontWeight: "700" }}>
            Booking Lead Details (
            <span id="dm-pnr" style={{ color: "var(--gold)" }} />
            )
          </h3>
          <button className="modal-close" id="dm-close">✕</button>
        </div>
        <div id="dm-body" />
      </div>
    </>
  );
}
