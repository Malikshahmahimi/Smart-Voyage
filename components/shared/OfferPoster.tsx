import { offerPhone, telHref, type OfferContent } from '@/lib/offers';

// Poster version of the monthly offer: an uploaded JPG / PNG / WebP in a styled frame, with an optional
// heading, highlights and Call / WhatsApp buttons. Drawn inside the section of HajjOffer.tsx.

const WHATSAPP = '917738836277';

export default function OfferPoster({ offer }: { offer: OfferContent }) {
  const { poster } = offer;
  const wide = poster.width > 0 && poster.height > 0 && poster.width / poster.height > 1.25;
  const phone = offerPhone(offer);
  const message = `Hi Smart Voyage, I'd like details about ${poster.title ? `the offer "${poster.title}"` : 'your current offer'}.`;

  return (
    <div className={wide ? 'offer-poster offer-poster-wide' : 'offer-poster'}>
      <div className="offer-poster-frame hajj-reveal">
        {poster.image ? (
          <a href={poster.image} target="_blank" rel="noopener noreferrer" className="offer-poster-link" aria-label="Open the offer poster in full size">
            <img
              src={poster.image}
              alt={poster.title ? `${poster.title} — offer poster` : 'Smart Voyage offer poster'}
              width={poster.width || undefined}
              height={poster.height || undefined}
              loading="lazy"
              decoding="async"
            />
            <span className="offer-poster-zoom">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M15 3h6v6M21 3l-7 7M9 21H3v-6M3 21l7-7" />
              </svg>
              View full size
            </span>
          </a>
        ) : (
          <div className="offer-poster-empty">Your poster will show here</div>
        )}
      </div>
      <div className="offer-poster-info hajj-reveal">
        <div className="hajj-featured-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#c4a344" aria-hidden="true">
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
          </svg>
          {offer.label || 'Featured Offer'}
        </div>
        {poster.title && <h2 className="hajj-offer-title">{poster.title}</h2>}
        {poster.subtitle && <h3 className="hajj-offer-subtitle">{poster.subtitle}</h3>}
        {poster.text && <p className="offer-poster-text">{poster.text}</p>}
        {poster.highlights.length > 0 && (
          <ul className="offer-poster-points">
            {poster.highlights.map((h, i) => (
              <li key={i}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                </svg>
                {h}
              </li>
            ))}
          </ul>
        )}
        <div className="offer-poster-actions">
          {phone && (
            <a href={telHref(phone)} className="offer-poster-btn offer-poster-call">
              Call {offer.contactName || 'us'} · {phone}
            </a>
          )}
          <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="offer-poster-btn offer-poster-wa">
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
