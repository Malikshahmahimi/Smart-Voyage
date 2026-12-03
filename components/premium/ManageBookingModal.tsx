import { IconClose } from '@/components/shared/Icons';
export default function ManageBookingModal() {
  return (
    <>
      <div className="sv-modal-backdrop" id="manage-modal-backdrop" />
      <div className="sv-manage-modal" id="manage-booking-modal" role="dialog" aria-modal="true" aria-labelledby="manage-heading">
        <button className="sv-modal-close" id="manage-modal-close" aria-label="Close modal"><IconClose /></button>
        <div className="sv-manage-search-view" id="manage-search-view">
          <div className="sv-manage-header">
            <div className="sv-manage-logo">
              SMART
              <span>VOYAGE</span>
            </div>
            <h3 className="sv-manage-title" id="manage-heading">Client Concierge Portal</h3>
            <p className="sv-manage-sub">Retrieve your live flight reservation, digital e-ticket, and scheduled luxury sedan transfer.</p>
          </div>
          <form id="pnr-lookup-form" className="sv-manage-form">
            <div className="sv-form-group">
              <label className="sv-label">Booking Reference (PNR) *</label>
              <input type="text" className="sv-input" id="lookup-pnr" placeholder="e.g. SV-7KQ4M9TX" required autoComplete="off" style={{ textTransform: "uppercase" }} />
            </div>
            <div className="sv-form-group">
              <label className="sv-label">Phone Number *</label>
              <input type="tel" className="sv-input" id="lookup-phone" placeholder="e.g. +91 9820199882" required autoComplete="tel" />
            </div>
            <div className="sv-lookup-error" id="lookup-error" style={{ display: "none" }} />
            <button type="submit" className="sv-btn-gold sv-btn-full" id="btn-lookup-submit">
              <span>Retrieve E-Ticket & Itinerary</span>
            </button>
          </form>
        </div>
        <div className="sv-eticket-view" id="manage-ticket-view" style={{ display: "none" }}>
          <div className="sv-eticket-actions-top no-print">
            <button type="button" className="sv-btn-back-lookup" id="btn-back-lookup">← Search Another Booking</button>
            <button type="button" className="sv-btn-print" id="btn-print-ticket">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9V2h12v7" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
              <span>Print / Save PDF</span>
            </button>
          </div>
          <div className="sv-eticket-card" id="eticket-printable-card" />
        </div>
      </div>
    </>
  );
}
