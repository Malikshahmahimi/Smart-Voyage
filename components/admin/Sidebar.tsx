// Admin navigation. The glass highlight ("nav-glider") slides to the active link (lib/admin/index.js).

export const NAV: { id: string; label: string; short: string; title: string; sub: string; icon: React.ReactNode }[] = [
  {
    id: 'leads-crm', label: 'Leads & Bookings', short: 'Leads', title: 'Leads & Bookings', sub: 'Every enquiry and booking from the website, live.',
    icon: <path d="M3 13h4l2 5 4-12 2 7h6" />,
  },
  {
    id: 'monthly-offers', label: 'Monthly Offers', short: 'Offers', title: 'Monthly Offers', sub: 'The featured offer on the Business and Economy pages.',
    icon: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  },
  {
    id: 'economy-deals', label: 'Economy Deals', short: 'Economy', title: 'Economy Deals', sub: 'Fare cards on the Economy page and their deal pages.',
    icon: <path d="M2.5 19h19M21 16v-2l-8-5V3.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-2.5V19" />,
  },
  {
    id: 'business-deals', label: 'Business Deals', short: 'Business', title: 'Business Deals', sub: 'Business & First Class deal cards and their pages.',
    icon: <><path d="M6 19V8a3 3 0 013-3h6a3 3 0 013 3v11" /><path d="M4 19h16M6 12h12" /></>,
  },
  {
    id: 'premium-destinations', label: 'Destinations', short: 'Places', title: 'Destinations', sub: 'Holiday packages, itineraries and region tabs.',
    icon: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" /></>,
  },
];

export const Icon = ({ children, size = 18 }: { children: React.ReactNode; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export default function Sidebar() {
  return (
    <aside className="sidebar glass">
      <div className="sidebar-logo">
        <span className="brand-mark" aria-hidden="true">
          <Icon size={16}><path d="M22 2L11 13" /><path d="M22 2l-7 20-4-9-9-4 20-7z" /></Icon>
        </span>
        <span className="brand-text">
          Smart <b>Voyage</b>
          <small>Admin Console</small>
        </span>
      </div>
      <nav className="sidebar-nav" aria-label="Admin sections">
        <span className="nav-glider" aria-hidden="true" />
        {NAV.map((n, i) => (
          <a key={n.id} href="#" className={i === 0 ? 'sidebar-link active' : 'sidebar-link'} data-panel={n.id} data-title={n.title} data-sub={n.sub}>
            <Icon>{n.icon}</Icon>
            <span>{n.label}</span>
          </a>
        ))}
      </nav>
      <div className="sidebar-back">
        <div className="sidebar-caption">Website</div>
        <a href="/" target="_blank" rel="noopener noreferrer">
          <Icon size={16}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" /></Icon>
          Business page
        </a>
        <a href="/economy" target="_blank" rel="noopener noreferrer">
          <Icon size={16}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" /></Icon>
          Economy page
        </a>
        <a href="#" id="btn-logout">
          <Icon size={16}><path d="M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3M10 17l-5-5 5-5M5 12h11" /></Icon>
          Log out
        </a>
      </div>
    </aside>
  );
}
