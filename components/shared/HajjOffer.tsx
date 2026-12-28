import { Fragment } from 'react';
import { telHref, type OfferContent } from '@/lib/offers';
import OfferPoster from './OfferPoster';
import OfferRail from './OfferRail';
import { IconPlane, IconUser, offerIcon } from './Icons';

// Featured monthly offers, shared by the Business and Economy pages. One offer fills the section;
// several become a horizontal scroll (OfferRail.tsx).
// The content comes from the live offers in the admin page (public.offers); see lib/offers.ts.

const PinIcon = () => (
  <div className="hajj-hotel-icon">
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
    </svg>
  </div>
);

export default function HajjOffer({ offers }: { offers: OfferContent[] }) {
  if (!offers.length) return null;
  return (
    <section className="hajj-offer" id="hajj-offer">
      <div className="hajj-offer-bg-pattern" />
      <button className="hajj-admin-toggle" id="hajj-admin-toggle" title="Toggle Hajj Offer Visibility">
        <span className="hajj-admin-toggle-dot" />
        {" "}
        <span id="hajj-toggle-text">OFFER LIVE</span>
      </button>
      <div className="hajj-container">
        {offers.length === 1
          ? <OfferBody offer={offers[0]} />
          : <OfferRail>{offers.map((offer, i) => <OfferBody key={i} offer={offer} />)}</OfferRail>}
      </div>
    </section>
  );
}

function OfferBody({ offer }: { offer: OfferContent }) {
  if (offer.mode === 'poster') return <OfferPoster offer={offer} />;
  return (
    <>
      <div className="hajj-offer-header hajj-reveal">
        <div className="hajj-featured-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#c4a344">
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
          </svg>
          {offer.label}
        </div>
        {" "}
        <div className="hajj-offer-since">{offer.since}</div>
        <h2 className="hajj-offer-title">{offer.title}</h2>
        <h3 className="hajj-offer-subtitle">{offer.subtitle}</h3>
        <div className="hajj-offer-route-row">
          <div className="hajj-route-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 2L11 13" />
              <path d="M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
            {offer.routeText}
            <strong>{offer.routeCode}</strong>
          </div>
          <div className="hajj-airline-logos">
            {offer.airlines.map((a, i) => (
              <span key={i} className="hajj-airline-pill"><IconPlane /> {a}</span>
            ))}
          </div>
          <span className="hajj-trusted-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#34d399">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
            </svg>
            {offer.trustedText}
          </span>
        </div>
      </div>
      <div className="hajj-groups-row hajj-reveal">
        {offer.groups.map((g, i) => (
          <div key={i} className="hajj-group-card">
            <div className="hajj-group-label">{g.label}</div>
            <div className="hajj-group-dates">
              <span className="hajj-group-date">{g.from}</span>
              <span className="hajj-group-arrow">→</span>
              <span className="hajj-group-date">{g.to}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center" }} className="hajj-reveal">
        <div className="hajj-duration-pill">
          {offer.durationText}
          <span className="hajj-pill-sep" />
          {offer.durationTag}
        </div>
      </div>
      <div className="hajj-packages-grid hajj-reveal">
        {offer.packages.map((p, i) => (
          <div key={i} className="hajj-package-card" data-tier={p.style}>
            <div className="hajj-pkg-header">
              <div className="hajj-pkg-tier-name">{p.name}</div>
              <div className="hajj-pkg-duration">{p.duration}</div>
            </div>
            <div className="hajj-pkg-prices">
              {p.prices.map((r, j) => (
                <div key={j} className="hajj-price-row">
                  <span className="hajj-bed-label">
                    <span className="hajj-bed-dot" />
                    {r.label}
                  </span>
                  <span className="hajj-price-val">{r.price}</span>
                </div>
              ))}
            </div>
            <div className="hajj-pkg-hotels">
              {p.hotels.map((h, j) => (
                <div key={j} className={`hajj-hotel-row ${j === 0 ? 'hajj-hotel-makkah' : 'hajj-hotel-madina'}`}>
                  <PinIcon />
                  <div className="hajj-hotel-text">
                    <div className="hajj-hotel-city">{h.city}</div>
                    <div className="hajj-hotel-name">{h.name}</div>
                    {h.tag ? <span className={`hajj-hotel-extra ${h.tagStyle}`}>{h.tag}</span> : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="hajj-bottom-info hajj-reveal">
        <div className="hajj-info-card">
          <div className="hajj-info-card-title">{offer.childTitle}</div>
          <div className="hajj-child-grid">
            {offer.children.map((k, i) => (
              <div key={i} className="hajj-child-item">
                <div className="hajj-child-icon">{offerIcon(`${k.age} ${k.range}`, <IconUser />)}</div>
                <div className="hajj-child-age">{k.age}</div>
                <div className="hajj-child-range">{k.range || " "}</div>
                <div className={k.sameAsAdult ? 'hajj-child-price same-adult' : 'hajj-child-price'}>{k.price}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="hajj-info-card">
          <div className="hajj-info-card-title">{offer.inclusionsTitle}</div>
          <div className="hajj-inclusions-grid">
            {offer.inclusions.map((x, i) => (
              <div key={i} className="hajj-inclusion-item">
                <div className="hajj-incl-icon">{offerIcon(x.text)}</div>
                <div className="hajj-incl-text">{x.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="hajj-contact-bar hajj-reveal">
        <div className="hajj-contact-person">
          <div className="hajj-contact-avatar"><IconUser /></div>
          <div>
            <div className="hajj-contact-name">{offer.contactName}</div>
            <div className="hajj-contact-label">{offer.contactLabel}</div>
          </div>
        </div>
        <div className="hajj-contact-sep" />
        <a href={telHref(offer.contactPhone)} className="hajj-contact-phone-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
          </svg>
          {offer.contactPhone}
        </a>
        <div className="hajj-support-badge">{offer.supportText}</div>
      </div>
      <div className="hajj-branches hajj-reveal">
        <span className="hajj-branch-label">Branches</span>
        {offer.branches.map((b, i) => (
          <Fragment key={i}>
            {i > 0 && <span className="hajj-branch-sep">|</span>}
            <span className="hajj-branch-name">{b}</span>
          </Fragment>
        ))}
      </div>
    </>
  );
}
