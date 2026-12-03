// Pieces shared by the destination and deal detail pages (and their admin previews).

/** CSS background-image value that is safe for any URL. */
export const bg = (url: string) => (url ? `url("${url.replace(/"/g, '%22')}")` : undefined);

export const pad = (n: number) => String(n).padStart(2, '0');

export function PlaneIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
  );
}

export function TopBar({ homeHref, backHref, backLabel, bookHref }: { homeHref: string; backHref: string; backLabel: string; bookHref: string }) {
  return (
    <div className="dp-topbar">
      <a href={homeHref} className="dp-logo" aria-label="Smart Voyage home">
        <span className="dp-logo-text">SMART<span>VOYAGE</span></span>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M22 2L11 13" />
          <path d="M22 2l-7 20-4-9-9-4 20-7z" />
        </svg>
      </a>
      <div className="dp-topbar-links">
        <a href={backHref} className="dp-topbar-link">← {backLabel}</a>
        <a href={bookHref} className="dp-topbar-call">Book now</a>
      </div>
    </div>
  );
}

export function PageFooter({ links }: { links: [string, string][] }) {
  return (
    <footer className="dp-footer">
      <div className="dp-wrap">
        <div><strong>SMART VOYAGE</strong> — Travel more, pay less</div>
        <div className="dp-footer-links">
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </div>
      </div>
    </footer>
  );
}

/** Section links under the hero; only shown when the page has more than one section. */
export function SubNav({ sections }: { sections: [string, string][] }) {
  if (sections.length < 2) return null;
  return (
    <nav className="dp-subnav" aria-label="Sections">
      <div className="dp-wrap">
        {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </div>
    </nav>
  );
}

export function IncludedLists({ yes, no, yesTitle = 'Included', noTitle = 'Not included' }: { yes: string[]; no: string[]; yesTitle?: string; noTitle?: string }) {
  return (
    <div className="dp-incl-grid">
      {yes.length > 0 && (
        <div className="dp-incl dp-incl-yes">
          <h3>{yesTitle}</h3>
          <ul>{yes.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </div>
      )}
      {no.length > 0 && (
        <div className="dp-incl dp-incl-no">
          <h3>{noTitle}</h3>
          <ul>{no.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

export function Facts({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="dp-facts">
      {items.map((f, i) => (
        <div key={i} className="dp-fact"><dt>{f.label}</dt><dd>{f.value}</dd></div>
      ))}
    </dl>
  );
}
