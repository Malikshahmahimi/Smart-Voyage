// Short facts under the Economy hero (no invented traveller counts).
const FACTS = [
  ['30 min', 'Call back — or your flight is free'],
  ['All airlines', 'Domestic & international'],
  ['1 expert', 'From quote to boarding'],
  ['24/7', 'WhatsApp & phone support'],
];

export default function StatsBar() {
  return (
    <section className="stats-bar reveal" id="stats">
      <div className="container">
        <div className="stats-grid">
          {FACTS.map(([n, label]) => (
            <div className="stat-item" key={label}>
              <div className="stat-number stat-text">{n}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
