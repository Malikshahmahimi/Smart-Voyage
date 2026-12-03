import { IconChat, IconClock, IconGlobe, IconHotel, IconMap, IconWallet } from '@/components/shared/Icons';

const FEATURES = [
  { icon: <IconWallet />, title: 'Low fares, checked for you', text: 'We compare fares across airlines and agent rates, and tell you the full price — baggage and seats included — before you pay.' },
  { icon: <IconChat />, title: 'Call back in 30 minutes', text: 'Send your route and date. A real agent calls you back with bookable fares — no call within 30 minutes and your flight is free.' },
  { icon: <IconClock />, title: 'Help before and after you fly', text: 'Date changes, cancellations, web check-in and extra baggage — message the same number and we sort it out.' },
  { icon: <IconGlobe />, title: 'Domestic and international', text: 'From Mumbai to Delhi, Kerala and Srinagar, to Dubai, Muscat, Jeddah and beyond — on every major airline.' },
  { icon: <IconHotel />, title: 'Hotels and visas too', text: 'Need a hotel, a UAE or Oman visa, or travel insurance? We can add them to the same booking.' },
  { icon: <IconMap />, title: 'Holidays and Umrah', text: 'Full holiday packages and Umrah trips with flights, hotels and transfers, planned around your dates.' },
];

export default function WhyUs() {
  return (
    <section className="why-us" id="why-us">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">Why Smart Voyage</div>
          <h2 className="section-title">
            Cheaper flights.
            <br />
            <span className="gold-text">Real people.</span>
          </h2>
          <p className="section-subtitle">
            You talk to an agent, not a booking robot — and you see the real price before you pay.
          </p>
        </div>
        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <div key={f.title} className="feature-card reveal" style={{ transitionDelay: `${(i + 1) / 10}s` }}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
