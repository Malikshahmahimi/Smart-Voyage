// One set of thin line icons for the whole public site (replaces emoji).
// Each icon is 1em square and uses the text colour, so it sizes and colours like the text around it.

type P = { size?: number | string; className?: string; title?: string };

function Svg({ size = '1em', className, title, children }: P & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ? `sv-icon ${className}` : 'sv-icon'}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {children}
    </svg>
  );
}

const make = (paths: React.ReactNode) => function Icon(p: P) { return <Svg {...p}>{paths}</Svg>; };

export const IconCar = make(<><path d="M5 17h14M3 17v-4l2-5a2 2 0 0 1 1.9-1.4h10.2A2 2 0 0 1 19 8l2 5v4" /><path d="M3 13h18" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></>);
export const IconTag = make(<><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" /><circle cx="7.5" cy="7.5" r="1.5" /></>);
export const IconUser = make(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>);
export const IconAward = make(<><circle cx="12" cy="9" r="6" /><path d="m8.5 14 -1.5 8 5-3 5 3-1.5-8" /></>);
export const IconPlane = make(<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z" />);
export const IconClipboard = make(<><rect x="6" y="4" width="12" height="17" rx="2" /><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3" /></>);
export const IconSearch = make(<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>);
export const IconGlobe = make(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>);
export const IconMoon = make(<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />);
export const IconStar = make(<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />);
export const IconHelp = make(<><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5h.01" /></>);
export const IconMail = make(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>);
export const IconPhone = make(<path d="M21 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 4.2 2 2 0 0 1 3.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L7.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.8 2Z" />);
export const IconPin = make(<><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" /><circle cx="12" cy="9" r="2.5" /></>);
export const IconClock = make(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>);
export const IconCheck = make(<path d="m5 12.5 4.5 4.5L19 7.5" />);
export const IconClose = make(<path d="M6 6l12 12M18 6 6 18" />);
export const IconWallet = make(<><path d="M3 7a2 2 0 0 1 2-2h13v4" /><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M16 13.5h2" /></>);
export const IconBolt = make(<path d="M13 2 4 14h7l-1 8 9-12h-7Z" />);
export const IconHotel = make(<><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M2 21h20" /><path d="M8 7h4M8 11h4M8 15h4" /></>);
export const IconMap = make(<><path d="m9 4-6 2v14l6-2 6 2 6-2V4l-6 2Z" /><path d="M9 4v14M15 6v14" /></>);
export const IconTicket = make(<><path d="M3 9a2 2 0 0 0 0 4v4a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-4a2 2 0 0 1 0-4V5a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1Z" transform="translate(0 1)" /><path d="M14 5v2M14 11v2M14 17v2" /></>);
export const IconDocument = make(<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></>);
export const IconBus = make(<><rect x="4" y="3" width="16" height="15" rx="3" /><path d="M4 11h16M8 21v-3M16 21v-3" /><circle cx="8" cy="14.5" r=".8" /><circle cx="16" cy="14.5" r=".8" /></>);
export const IconUtensils = make(<><path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18" /><path d="M17 21V3c-2 1-3 3.5-3 7h3" /></>);
export const IconShirt = make(<path d="M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3a4 4 0 0 1-8 0Z" />);
export const IconDroplet = make(<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />);
export const IconGift = make(<><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M5 12v9h14v-9M12 8v13M12 8S10.5 3 8 4s0 4 4 4ZM12 8s1.5-5 4-4 0 4-4 4Z" /></>);
export const IconBed = make(<><path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-8v5" /><circle cx="6.5" cy="11" r="1.5" /></>);
export const IconBaby = make(<><circle cx="12" cy="9" r="5" /><path d="M10 9h.01M14 9h.01M10.5 11.5c.8.6 2.2.6 3 0M7 21a5 5 0 0 1 10 0" /></>);
export const IconArrowRight = make(<path d="M5 12h14M13 6l6 6-6 6" />);
export const IconShield = make(<><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6Z" /><path d="m9 12 2 2 4-4" /></>);
export const IconChat = make(<path d="M21 12a8 8 0 0 1-11.8 7L4 20l1-4.6A8 8 0 1 1 21 12Z" />);
export const IconSparkle = make(<path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7Z" />);
export const IconLandmark = make(<><path d="M3 21h18M5 21V10M19 21V10M9 21v-6h6v6" /><path d="M12 3c2.5 1.5 5 3 5 6H7c0-3 2.5-4.5 5-6Z" /></>);
export const IconWarning = make(<><path d="M12 3 2 20h20Z" /><path d="M12 10v4M12 17h.01" /></>);

/** Picks an icon for a monthly-offer row from its text (the stored emoji are not shown any more). */
export function offerIcon(text: string, fallback: React.ReactNode = <IconCheck />) {
  const t = text.toLowerCase();
  if (/ticket|air|flight/.test(t)) return <IconTicket />;
  if (/visa|document|passport/.test(t)) return <IconDocument />;
  if (/hotel|accommodation|stay|room/.test(t)) return <IconHotel />;
  if (/transport|bus|transfer|coach/.test(t)) return <IconBus />;
  if (/food|meal|breakfast|lunch|dinner/.test(t)) return <IconUtensils />;
  if (/laundry|cloth/.test(t)) return <IconShirt />;
  if (/zamzam|water/.test(t)) return <IconDroplet />;
  if (/kit|gift/.test(t)) return <IconGift />;
  if (/ziyarat|tour|mosque|visit/.test(t)) return <IconLandmark />;
  if (/infant|baby/.test(t)) return <IconBaby />;
  if (/bed/.test(t)) return <IconBed />;
  if (/child|kid|adult/.test(t)) return <IconUser />;
  return fallback;
}

/** Five filled stars (used on real customer reviews). */
export function Stars({ className = 'sv-stars' }: { className?: string }) {
  return (
    <span className={className} role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map(i => (
        <svg key={i} width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
        </svg>
      ))}
    </span>
  );
}
