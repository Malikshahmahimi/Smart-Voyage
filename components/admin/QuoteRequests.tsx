'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { api, GlassPills, onPanelOpen, toast, TOKEN_KEY } from './adminUi';

// "Booking requests" in Leads & Bookings: every checkout and enquiry from the website. Checkouts the visitor
// started but did not submit (after typing a phone number) show as "Unfinished checkout" — call them first.
// Requests marked Booked or Lost are finished: they move from "Active" to "Old bookings".

type Quote = {
  id: string; source: string; name: string | null; phone: string | null; email: string | null;
  destination: string | null; message: string | null; status: string; notes: string | null; created_at: string;
};

const STATUSES: [string, string][] = [['new', 'New'], ['contacted', 'Contacted'], ['quoted', 'Fares sent'], ['booked', 'Booked'], ['lost', 'Lost']];
const SOURCE: Record<string, string> = {
  'checkout-business': 'Business booking', 'checkout-economy': 'Economy booking',
  'checkout-business-draft': 'Business booking', 'checkout-economy-draft': 'Economy booking',
  'quote-business': 'Business search', 'quote-economy': 'Economy', 'contact-economy': 'Economy form', 'contact-business': 'Business form',
};
type View = 'active' | 'old' | 'all';
const PAGE = 20; // requests shown before "Show more"
const isOld = (q: { status: string }) => q.status === 'booked' || q.status === 'lost';
const EMPTY: Record<View, string> = {
  active: 'Nothing waiting. New requests appear here the moment someone starts a booking.',
  old: 'No old bookings yet. Requests move here when you mark them Booked or Lost.',
  all: 'No booking requests yet. They appear here the moment someone starts a booking.',
};
const isDraft = (q: { source: string }) => q.source.endsWith('-draft');

function ago(iso: string) {
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

const waNumber = (phone: string | null) => {
  const d = (phone || '').replace(/\D/g, '');
  return d.length === 10 ? '91' + d : d;
};

/** Short two-note chime (no sound file needed). */
function chime() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    [880, 1318.5].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      const t = ctx.currentTime + i * 0.16;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.55);
    });
  } catch { /* sound blocked until the page is clicked once */ }
}

/** Minutes left of the 30-minute promise (negative = overdue). */
const minutesLeft = (iso: string) => Math.ceil((new Date(iso).getTime() + 30 * 60000 - Date.now()) / 60000);

type AlertStatus = { email: boolean; emailTo: string[]; telegram: boolean };

export default function QuoteRequests() {
  const [quotes, setQuotes] = useState<Quote[] | null>(null);
  const [error, setError] = useState('');
  const [alerts, setAlerts] = useState<AlertStatus | null>(null);
  const [view, setView] = useState<View>('active');
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(PAGE);
  const [testing, setTesting] = useState(false);
  const [desktop, setDesktop] = useState<NotificationPermission | 'unsupported'>('default');
  const seen = useRef<Set<string> | null>(null);

  const load = useCallback(async () => {
    if (!sessionStorage.getItem(TOKEN_KEY)) return;
    try {
      setError('');
      const data = await api('/api/admin/quotes');
      const list: Quote[] = data.quotes;
      // Anything we have not seen since the page opened is new: sound, pop-up and desktop notification
      if (seen.current) {
        const fresh = list.filter(q => !seen.current!.has(q.id));
        fresh.forEach(q => {
          const label = `${isDraft(q) ? 'Started booking' : 'New booking'}: ${q.name || 'no name'}${q.destination ? ` — ${q.destination}` : ''}`;
          toast(label);
          if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
            try { new Notification('Smart Voyage', { body: `${label}\n${q.phone || ''}`, tag: q.id }); } catch { /* ignore */ }
          }
        });
        if (fresh.length) chime();
      }
      seen.current = new Set(list.map(q => q.id));
      setQuotes(list);
    } catch (err) {
      setError((err as Error).message);
    }
  }, []);

  useEffect(() => {
    load();
    const off = onPanelOpen('leads-crm', load);
    // Check every 30 seconds while the admin page is on screen (paused while the browser tab is hidden;
    // checks right away when you come back)
    const t = setInterval(() => { if (document.visibilityState === 'visible') load(); }, 30000);
    const onVisible = () => { if (document.visibilityState === 'visible') load(); };
    document.addEventListener('visibilitychange', onVisible);
    setDesktop(typeof Notification === 'undefined' ? 'unsupported' : Notification.permission);
    const getAlerts = () => api('/api/admin/alerts').then(setAlerts).catch(() => {});
    if (sessionStorage.getItem(TOKEN_KEY)) getAlerts();
    window.addEventListener('sv-admin-ready', getAlerts);
    return () => { off(); clearInterval(t); document.removeEventListener('visibilitychange', onVisible); window.removeEventListener('sv-admin-ready', getAlerts); };
  }, [load]);

  // Show unhandled count in the browser tab title
  useEffect(() => {
    const n = quotes?.filter(q => q.status === 'new').length || 0;
    const base = document.title.replace(/^\(\d+\) /, '');
    document.title = n ? `(${n}) ${base}` : base;
  }, [quotes]);

  async function testAlert() {
    setTesting(true);
    try {
      const r = await api('/api/admin/alerts', { method: 'POST' });
      toast(`Test alert sent by ${r.sent.join(' and ')}. Check your ${r.sent.includes('email') ? 'inbox' : 'Telegram'}.`);
    } catch (err) {
      toast((err as Error).message, 'error');
    } finally {
      setTesting(false);
    }
  }

  async function enableDesktop() {
    if (typeof Notification === 'undefined') return;
    const p = await Notification.requestPermission();
    setDesktop(p);
    if (p === 'granted') { chime(); toast('Desktop alerts are on for this browser.'); }
  }

  async function setStatus(q: Quote, status: string) {
    setQuotes(list => list && list.map(x => (x.id === q.id ? { ...x, status } : x)));
    try {
      await api(`/api/admin/quotes/${q.id}`, { method: 'PATCH', body: JSON.stringify({ status }) });
      const moved = isOld({ status }) === isOld(q) ? '' : isOld({ status }) ? ' Moved to Old bookings.' : ' Moved back to Active.';
      toast(`Marked as “${STATUSES.find(s => s[0] === status)?.[1]}”.${moved}`);
    } catch (err) {
      toast((err as Error).message, 'error');
      load();
    }
  }

  const fresh = quotes?.filter(q => q.status === 'new' && !isDraft(q)).length || 0;
  const drafts = quotes?.filter(q => q.status === 'new' && isDraft(q)).length || 0;

  const inView = (v: View) => (quotes || []).filter(q => v === 'all' || isOld(q) === (v === 'old'));
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const found = inView(view).filter(q => {
    const text = [q.name, q.phone, q.email, q.destination, q.message].join(' ').toLowerCase();
    return words.every(w => text.includes(w));
  });
  const tab = (key: View, label: string) => ({ key, label: <>{label} <span>{inView(key).length}</span></> });

  return (
    <div className="card">
      <div className="card-title">
        <span>Booking requests</span>
        <span className="dest-head-actions">
          {drafts > 0 && <span className="badge quote-draft-badge">{drafts} unfinished</span>}
          <span className={fresh ? 'badge live-badge' : 'badge'}>{fresh ? <><i />{fresh} new</> : `${quotes?.length || 0} total`}</span>
        </span>
      </div>
      <div className="alert-bar">
        <span className={alerts?.email ? 'alert-chip on' : 'alert-chip'}>{alerts?.email ? `Email alerts on → ${alerts.emailTo.join(', ')}` : 'Email alerts off'}</span>
        <span className={alerts?.telegram ? 'alert-chip on' : 'alert-chip'}>{alerts?.telegram ? 'Telegram alerts on' : 'Telegram off'}</span>
        {desktop !== 'unsupported' && (
          <button type="button" className={desktop === 'granted' ? 'alert-chip on' : 'alert-chip alert-chip-btn'} onClick={desktop === 'granted' ? chime : enableDesktop}>
            {desktop === 'granted' ? 'Desktop alerts on' : desktop === 'denied' ? 'Desktop alerts blocked in browser' : 'Turn on desktop alerts'}
          </button>
        )}
        {(alerts?.email || alerts?.telegram) && <button type="button" className="btn btn-outline btn-sm" disabled={testing} onClick={testAlert}>{testing ? 'Sending…' : 'Send test alert'}</button>}
      </div>
      <p className="offer-hint">Every booking and enquiry from the website. <strong>Call within 30 minutes</strong> — the site promises a free flight otherwise. “Unfinished checkout” means they typed their number but didn&apos;t press the final button.</p>
      {error && <div className="offer-error">{error} <button type="button" className="btn btn-outline btn-sm" onClick={load}>Try again</button></div>}
      {!quotes && !error && <div className="offer-empty">Loading booking requests…</div>}
      {quotes && (
        <div className="quote-tools">
          <GlassPills<View>
            items={[tab('active', 'Active'), tab('old', 'Old bookings'), tab('all', 'All')]}
            value={view}
            onChange={v => { setView(v); setLimit(PAGE); }}
            className="lead-filter-bar"
          />
          <input type="search" className="form-input" value={search} onChange={e => { setSearch(e.target.value); setLimit(PAGE); }} placeholder="Search name, phone or city" aria-label="Search booking requests" />
        </div>
      )}
      {quotes && found.length === 0 && <div className="offer-empty">{words.length ? `Nothing found for “${search.trim()}” here.` : EMPTY[view]}</div>}
      <div className="offer-list">
        {found.slice(0, limit).map(q => {
          const wa = waNumber(q.phone);
          const msg = `Hi ${q.name || ''}, this is Smart Voyage about your booking${q.destination ? ` for ${q.destination}` : ''}. `;
          return (
            <div key={q.id} className={q.status === 'new' ? 'offer-item quote-item quote-new' : 'offer-item quote-item'}>
              <div className="offer-item-main">
                <div className="offer-item-name">
                  {q.name || 'No name'}
                  <span className="offer-status scheduled">{SOURCE[q.source] || q.source}</span>
                  {isDraft(q) && <span className="offer-status quote-draft">Unfinished checkout</span>}
                  {q.status === 'new' && !isDraft(q) && (() => {
                    const m = minutesLeft(q.created_at);
                    return <span className={m > 10 ? 'offer-status quote-timer' : 'offer-status quote-timer quote-urgent'}>{m > 0 ? `Call within ${m} min` : `Overdue by ${-m} min`}</span>;
                  })()}
                  <span className="quote-time">{ago(q.created_at)}</span>
                </div>
                <div className="offer-item-meta">
                  <strong>{q.destination || 'Route not given'}</strong> · {q.phone || 'no phone'}{q.email ? ` · ${q.email}` : ''}
                </div>
                {q.message && <div className="quote-details">{q.message.split('\n').map((l, i) => <span key={i}>{l}</span>)}</div>}
              </div>
              <div className="offer-item-actions">
                <select className={`status-select ${q.status}`} value={q.status} onChange={e => setStatus(q, e.target.value)} aria-label="Status">
                  {STATUSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
                {wa && <a className="btn btn-gold btn-sm" href={`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer" onClick={() => q.status === 'new' && setStatus(q, 'contacted')}>WhatsApp</a>}
                {q.phone && <a className="btn btn-outline btn-sm" href={`tel:${q.phone.replace(/[^\d+]/g, '')}`}>Call</a>}
              </div>
            </div>
          );
        })}
      </div>
      {found.length > limit && (
        <button type="button" className="btn btn-outline btn-sm quote-more" onClick={() => setLimit(n => n + PAGE)}>Show more ({found.length - limit} left)</button>
      )}
    </div>
  );
}
