'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { IconArrowRight, IconCheck, IconMail, IconPlane, IconShield, IconUser } from '@/components/shared/Icons';

// Booking checkout (/book, /economy/book). Steps: trip → email → contact & address → travellers → request.
// Once a valid mobile number is entered, the checkout is saved as you go (an "unfinished booking" in the
// admin), so an agent can help even if the visitor never presses the final button.

export type CheckoutFare = { name: string; detail: string; price: number };
export type CheckoutItem = {
  kind: 'business' | 'economy';
  type: 'flight' | 'deal' | 'package';
  title: string;
  subtitle?: string;
  image?: string;
  price?: number;
  priceNote?: string;
  fares?: CheckoutFare[];
  fare?: string;
  from?: string; to?: string; depart?: string; ret?: string; trip?: string; cabin?: string;
  adults?: number; children?: number; infants?: number;
  homeHref: string;
  backHref: string;
};

const CABINS = ['Economy', 'Premium Economy', 'Business', 'First'];
const TRIPS = ['One Way', 'Round Trip', 'Multi-City'];
const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneOk = (p: string) => p.replace(/\D/g, '').length >= 10;
const SAVE_KEY = 'sv_checkout';

type Form = {
  from: string; to: string; depart: string; arrival: string; ret: string; trip: string; cabin: string; fare: string;
  adults: number; children: number; infants: number;
  email: string; name: string; phone: string; address: string; city: string; pin: string;
  travellers: string[]; note: string; website: string;
};

function Counter({ label, hint, value, min, onChange }: { label: string; hint: string; value: number; min: number; onChange: (v: number) => void }) {
  return (
    <div className="co-counter">
      <div><strong>{label}</strong><span>{hint}</span></div>
      <div className="co-counter-ctrl">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Fewer ${label}`}>−</button>
        <span>{value}</span>
        <button type="button" onClick={() => onChange(Math.min(9, value + 1))} disabled={value >= 9} aria-label={`More ${label}`}>+</button>
      </div>
    </div>
  );
}

export default function Checkout({ item }: { item: CheckoutItem }) {
  const [f, setF] = useState<Form>(() => ({
    from: item.from || '', to: item.to || '', depart: item.depart || '', arrival: '', ret: item.ret || '',
    trip: item.trip || 'Round Trip', cabin: item.cabin || (item.kind === 'economy' ? 'Economy' : 'Business'),
    fare: item.fare || item.fares?.[0]?.name || '',
    adults: item.adults || 1, children: item.children || 0, infants: item.infants || 0,
    email: '', name: '', phone: '', address: '', city: '', pin: '', travellers: [], note: '', website: '',
  }));
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [saved, setSaved] = useState<'idle' | 'saving' | 'saved'>('idle');
  const id = useRef<string | null>(null);
  const submitting = useRef(false);
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF(p => ({ ...p, [k]: v }));

  // Remember the email on this device, and continue the same unfinished booking after a reload
  useEffect(() => {
    try {
      const s = JSON.parse(sessionStorage.getItem(SAVE_KEY) || 'null');
      if (s && s.page === location.pathname + location.search) { id.current = s.id; setF(p => ({ ...p, ...s.form })); setStep(s.step || 1); }
      else { const email = localStorage.getItem('sv_email'); if (email) setF(p => ({ ...p, email })); }
    } catch { /* storage blocked */ }
  }, []);

  const fare = item.fares?.find(x => x.name === f.fare);
  const unit = fare?.price || item.price || 0;
  const payers = f.adults + f.children;
  const estimate = unit ? unit * payers : 0;
  const routeText = f.from || f.to ? `${f.from || '…'} → ${f.to || '…'}` : '';

  const payload = useMemo(() => ({
    kind: item.kind, itemTitle: item.type === 'flight' ? `${f.cabin} flight ${routeText}` : item.title,
    fare: f.fare, priceShown: unit ? `${inr(unit)} per person${estimate ? ` (est. total ${inr(estimate)})` : ''}` : '',
    from: f.from, to: f.to, depart: f.depart, arrival: f.arrival, return: f.ret, trip: f.trip, cabin: f.cabin,
    adults: f.adults, children: f.children, infants: f.infants,
    email: f.email, name: f.name, phone: f.phone, address: f.address, city: f.city, pin: f.pin,
    travellers: f.travellers, note: f.note, website: f.website,
    page: typeof window !== 'undefined' ? location.pathname + location.search : '',
  }), [f, item, unit, estimate, routeText]);

  // Save as you go once there is a valid mobile number (unfinished booking)
  useEffect(() => {
    if (done || !phoneOk(f.phone)) return;
    const timer = setTimeout(async () => {
      if (submitting.current) return;
      setSaved('saving');
      try {
        const res = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...payload, id: id.current }) });
        const data = await res.json().catch(() => ({}));
        if (data.success && data.id) {
          id.current = data.id;
          try { const s = JSON.parse(sessionStorage.getItem(SAVE_KEY) || '{}'); sessionStorage.setItem(SAVE_KEY, JSON.stringify({ ...s, id: data.id })); } catch { /* ignore */ }
        }
        setSaved('saved');
      } catch { setSaved('idle'); }
    }, 1200);
    return () => clearTimeout(timer);
  }, [payload, f.phone, done]);

  useEffect(() => {
    try { sessionStorage.setItem(SAVE_KEY, JSON.stringify({ page: location.pathname + location.search, id: id.current, step, form: { ...f, website: '' } })); } catch { /* ignore */ }
  }, [f, step]);

  function next(from: number) {
    setError('');
    if (from === 1) {
      if (item.type === 'flight' && (!f.from.trim() || !f.to.trim())) return setError('Please enter where you are flying from and to.');
      if (!f.depart.trim()) return setError(item.type === 'package' ? 'Please choose your travel date.' : 'Please choose your departure date.');
    }
    if (from === 2) {
      if (!EMAIL.test(f.email.trim())) return setError('Please enter a valid email address.');
      try { localStorage.setItem('sv_email', f.email.trim()); } catch { /* ignore */ }
    }
    if (from === 3) {
      if (!f.name.trim()) return setError('Please enter your full name.');
      if (!phoneOk(f.phone)) return setError('Please enter a valid 10-digit mobile number.');
      if (!f.travellers[0]) set('travellers', [f.name.trim(), ...f.travellers.slice(1)]);
    }
    setStep(from + 1);
    requestAnimationFrame(() => document.getElementById(`co-step-${from + 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  async function submit() {
    if (submitting.current) return;
    submitting.current = true;
    setError('');
    setSending(true);
    try {
      const res = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...payload, id: id.current, submit: true }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || 'Could not send your booking.');
      setDone(data.ref || '');
      try { sessionStorage.removeItem(SAVE_KEY); } catch { /* ignore */ }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError((err as Error).message);
      submitting.current = false;
    } finally {
      setSending(false);
    }
  }

  const theme = item.kind === 'economy' ? 'co co-dark' : 'co';
  const total = f.adults + f.children + f.infants;

  const summary = (
    <aside className="co-summary">
      <div className="co-card">
        {item.image && <div className="co-sum-img" style={{ backgroundImage: `url("${item.image.replace(/"/g, '%22')}")` }} />}
        <div className="co-sum-body">
          <div className="co-sum-eyebrow">{item.type === 'package' ? 'Holiday package' : item.type === 'deal' ? `${f.cabin} deal` : `${f.cabin} flight`}</div>
          <div className="co-sum-title">{item.type === 'flight' ? routeText || 'Your flight' : item.title}</div>
          {item.subtitle && <div className="co-sum-sub">{item.subtitle}</div>}
          <dl className="co-sum-list">
            {item.type !== 'flight' && routeText && <><dt>Route</dt><dd>{routeText}</dd></>}
            {f.depart && <><dt>{item.type === 'package' ? 'Travel date' : 'Departure'}</dt><dd>{f.depart}</dd></>}
            {f.arrival && <><dt>Arrival</dt><dd>{f.arrival}</dd></>}
            {f.ret && <><dt>Return</dt><dd>{f.ret}</dd></>}
            {f.fare && <><dt>Fare</dt><dd>{f.fare}</dd></>}
            <dt>Travellers</dt><dd>{total} {total === 1 ? 'person' : 'people'}</dd>
          </dl>
          <div className="co-sum-price">
            {unit ? (
              <>
                <span>{inr(unit)} <small>/ person{item.priceNote ? `, ${item.priceNote}` : ''}</small></span>
                {payers > 1 && <span className="co-sum-total">Estimated total <strong>{inr(estimate)}</strong></span>}
              </>
            ) : <span className="co-sum-free">Best fare confirmed on your call</span>}
          </div>
          <p className="co-fine">You don&apos;t pay now. An agent calls you to confirm the live fare and take payment.</p>
        </div>
      </div>
      <div className="co-promise"><IconShield /> No call within 30 minutes? Your flight is free.</div>
    </aside>
  );

  if (done !== null) {
    return (
      <div className={theme}>
        <TopBar item={item} />
        <main className="co-wrap co-done">
          <div className="co-done-icon"><IconCheck /></div>
          <h1>Booking request received</h1>
          <p>Thank you{f.name ? `, ${f.name.split(' ')[0]}` : ''}. An agent will call you on <strong>{f.phone}</strong> within 30 minutes to confirm the live fare and complete your booking. A copy goes to <strong>{f.email}</strong>.</p>
          {done && <div className="co-ref">Booking reference <strong>{done}</strong></div>}
          <div className="co-promise co-promise-center"><IconShield /> No call within 30 minutes? Your flight is free.</div>
          <a className="co-btn co-btn-primary co-btn-inline" href={item.homeHref}>Back to Smart Voyage</a>
        </main>
      </div>
    );
  }

  const stepHead = (n: number, title: string, summaryText: string, icon: React.ReactNode) => (
    <div className="co-step-head">
      <span className={step > n ? 'co-num co-num-done' : 'co-num'}>{step > n ? <IconCheck /> : n}</span>
      <div className="co-step-title"><h2>{title}</h2>{step > n && <p>{summaryText}</p>}</div>
      {step > n ? <button type="button" className="co-edit" onClick={() => setStep(n)}>Edit</button> : <span className="co-step-icon">{icon}</span>}
    </div>
  );

  return (
    <div className={theme}>
      <TopBar item={item} />
      <main className="co-wrap co-layout">
        <div className="co-main">
          <h1 className="co-h1">Complete your booking</h1>
          <p className="co-lead">Four quick steps. You don&apos;t pay now — an agent calls you within 30 minutes to confirm the fare.</p>

          {/* 1. Trip */}
          <section id="co-step-1" className={step === 1 ? 'co-step co-active' : 'co-step'}>
            {stepHead(1, 'Your trip', [routeText || item.title, f.depart, `${total} traveller${total > 1 ? 's' : ''}`].filter(Boolean).join(' · '), <IconPlane />)}
            {step === 1 && (
              <div className="co-body">
                {item.type === 'flight' && (
                  <div className="co-grid">
                    <label className="co-field"><span>From</span><input value={f.from} onChange={e => set('from', e.target.value)} placeholder="City or airport" /></label>
                    <label className="co-field"><span>To</span><input value={f.to} onChange={e => set('to', e.target.value)} placeholder="City or airport" /></label>
                    <label className="co-field"><span>Trip</span><select value={f.trip} onChange={e => set('trip', e.target.value)}>{TRIPS.map(x => <option key={x}>{x}</option>)}</select></label>
                    <label className="co-field"><span>Cabin</span><select value={f.cabin} onChange={e => set('cabin', e.target.value)}>{CABINS.map(x => <option key={x}>{x}</option>)}</select></label>
                  </div>
                )}
                {item.fares && item.fares.length > 0 && (
                  <div className="co-fares" role="radiogroup" aria-label="Fare">
                    {item.fares.map(x => (
                      <button key={x.name} type="button" role="radio" aria-checked={f.fare === x.name} className={f.fare === x.name ? 'co-fare active' : 'co-fare'} onClick={() => set('fare', x.name)}>
                        <span className="co-fare-name">{x.name}</span>
                        <span className="co-fare-price">{inr(x.price)}</span>
                        <span className="co-fare-detail">{x.detail}</span>
                      </button>
                    ))}
                  </div>
                )}
                <div className="co-grid">
                  <label className="co-field"><span>{item.type === 'package' ? 'Travel date' : 'Departure'}</span><input type="date" value={f.depart} onChange={e => set('depart', e.target.value)} /></label>
                  <label className="co-field"><span>Arrival <em>(optional)</em></span><input type="date" value={f.arrival} min={f.depart || undefined} onChange={e => set('arrival', e.target.value)} /></label>
                  {(item.type !== 'package' && f.trip !== 'One Way') && <label className="co-field"><span>Return <em>(optional)</em></span><input type="date" value={f.ret} min={f.arrival || f.depart || undefined} onChange={e => set('ret', e.target.value)} /></label>}
                </div>
                <div className="co-counters">
                  <Counter label="Adults" hint="12+ years" value={f.adults} min={1} onChange={v => set('adults', v)} />
                  <Counter label="Children" hint="2–11 years" value={f.children} min={0} onChange={v => set('children', v)} />
                  <Counter label="Infants" hint="Under 2" value={f.infants} min={0} onChange={v => set('infants', v)} />
                </div>
                <button type="button" className="co-btn co-btn-primary" onClick={() => next(1)}>Continue <IconArrowRight /></button>
              </div>
            )}
          </section>

          {/* 2. Email */}
          <section id="co-step-2" className={step === 2 ? 'co-step co-active' : step < 2 ? 'co-step co-locked' : 'co-step'}>
            {stepHead(2, 'Continue with email', f.email, <IconMail />)}
            {step === 2 && (
              <div className="co-body">
                <p className="co-hint">We&apos;ll send your booking confirmation and e-ticket to this address.</p>
                <label className="co-field"><span>Email address</span><input type="email" autoComplete="email" value={f.email} onChange={e => set('email', e.target.value)} placeholder="you@example.com" onKeyDown={e => e.key === 'Enter' && next(2)} /></label>
                <button type="button" className="co-btn co-btn-primary" onClick={() => next(2)}>Continue <IconArrowRight /></button>
              </div>
            )}
          </section>

          {/* 3. Contact & address */}
          <section id="co-step-3" className={step === 3 ? 'co-step co-active' : step < 3 ? 'co-step co-locked' : 'co-step'}>
            {stepHead(3, 'Contact & address', [f.name, f.phone, f.city].filter(Boolean).join(' · '), <IconUser />)}
            {step === 3 && (
              <div className="co-body">
                <div className="co-grid">
                  <label className="co-field co-wide"><span>Full name</span><input autoComplete="name" value={f.name} onChange={e => set('name', e.target.value)} placeholder="As on passport / ID" /></label>
                  <label className="co-field co-wide"><span>Mobile number</span><input type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 98xxx xxxxx" /></label>
                  <label className="co-field co-wide"><span>Address{item.kind === 'business' && <em> — for your complimentary airport pickup</em>}</span><input autoComplete="street-address" value={f.address} onChange={e => set('address', e.target.value)} placeholder="Flat, building, street" /></label>
                  <label className="co-field"><span>City</span><input autoComplete="address-level2" value={f.city} onChange={e => set('city', e.target.value)} /></label>
                  <label className="co-field"><span>PIN code</span><input inputMode="numeric" autoComplete="postal-code" value={f.pin} onChange={e => set('pin', e.target.value)} /></label>
                </div>
                <input className="co-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={e => set('website', e.target.value)} />
                <p className="co-hint co-save-note">We save these details as you type so an agent can help you finish your booking.{saved === 'saved' ? ' Saved.' : ''}</p>
                <button type="button" className="co-btn co-btn-primary" onClick={() => next(3)}>Continue <IconArrowRight /></button>
              </div>
            )}
          </section>

          {/* 4. Travellers */}
          <section id="co-step-4" className={step === 4 ? 'co-step co-active' : 'co-step co-locked'}>
            {stepHead(4, 'Travellers', '', <IconUser />)}
            {step === 4 && (
              <div className="co-body">
                <p className="co-hint">Names exactly as on passports. You can also share these on the call.</p>
                <div className="co-grid">
                  {Array.from({ length: total }, (_, i) => (
                    <label key={i} className="co-field">
                      <span>{i < f.adults ? `Adult ${i + 1}` : i < f.adults + f.children ? `Child ${i - f.adults + 1}` : `Infant ${i - f.adults - f.children + 1}`} <em>(optional)</em></span>
                      <input value={f.travellers[i] || ''} onChange={e => { const list = f.travellers.slice(); list[i] = e.target.value; set('travellers', list); }} placeholder="First and last name" />
                    </label>
                  ))}
                  <label className="co-field co-wide"><span>Anything we should know? <em>(optional)</em></span><textarea rows={2} value={f.note} onChange={e => set('note', e.target.value)} placeholder="Preferred airline, meal, wheelchair, flexible dates…" /></label>
                </div>
                {error && <div className="co-error" role="alert">{error}</div>}
                <button type="button" className="co-btn co-btn-primary co-btn-big" disabled={sending} onClick={submit}>{sending ? 'Sending…' : 'Request booking'}</button>
                <p className="co-fine co-center">By requesting, you agree that we may call and message you about this booking.</p>
              </div>
            )}
          </section>
          {error && step < 4 && <div className="co-error" role="alert">{error}</div>}
        </div>
        {summary}
      </main>
    </div>
  );
}

function TopBar({ item }: { item: CheckoutItem }) {
  return (
    <header className="co-topbar">
      <div className="co-wrap co-topbar-in">
        <a href={item.homeHref} className="co-logo">SMART<span>VOYAGE</span></a>
        <span className="co-secure"><IconShield /> Secure booking</span>
        <a href={item.backHref} className="co-back">← Back</a>
      </div>
    </header>
  );
}
