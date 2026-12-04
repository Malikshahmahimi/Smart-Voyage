/**
 * Business | Economy switch in the top bar (Business: next to Manage Booking; Economy: before Book Now).
 * On phones it is hidden: the menu (☰) has the link to the other page.
 */
export default function ClassToggle({ current }: { current: 'business' | 'economy' }) {
  const seg = (kind: 'business' | 'economy', href: string, label: string) =>
    kind === current ? (
      <span className="class-switch-seg is-active" aria-current="page">{label}</span>
    ) : (
      <a className="class-switch-seg" href={href} data-class-link="">{label}</a>
    );
  return (
    <nav className={`class-switch class-switch--${current}`} id="class-toggle" aria-label="Business or Economy">
      <span className="class-switch-glider" aria-hidden="true" />
      {seg('business', '/', 'Business')}
      {seg('economy', '/economy', 'Economy')}
    </nav>
  );
}
