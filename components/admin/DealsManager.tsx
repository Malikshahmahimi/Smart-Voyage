'use client';

import { useCallback, useEffect, useState } from 'react';
import { api, Field, ImageField, LinesField, onPanelOpen, Rows, toast, TOKEN_KEY } from './adminUi';
import { EditorWithPreview } from './LivePreview';
import { formatINR, slugify } from '@/lib/destinations';
import { CABINS, dealPath, EMPTY_DEAL_CONTENT, TRIP_TYPES, type Deal, type DealContent, type DealKind } from '@/lib/deals';

// Admin "Economy Deals" and "Business Deals" tabs: the deal cards on each page and each card's detail page.

type Draft = Omit<Deal, 'id' | 'updated_at' | 'updated_by'> & { id: string | null };

const blankDraft = (kind: DealKind, sort: number): Draft => ({
  id: null, kind, slug: '', sort, active: false, city: '', tagline: kind === 'business' ? 'Save 25–60%* on Business Class' : '',
  from_code: 'BOM', from_city: 'Mumbai', to_code: '', to_city: '', trip: 'One Way', cabin: kind === 'business' ? 'Business' : 'Economy',
  image_url: '', badge: '', price: 0, regular_price: 0, content: structuredClone(EMPTY_DEAL_CONTENT),
});

const PAGE_NAME: Record<DealKind, string> = { economy: 'Economy page — “Today’s Best Fares”', business: 'Business page — “Best Deals”' };
const num = (v: string) => Math.max(0, Math.round(Number(v.replace(/[^\d]/g, '')) || 0));

// ---------------------------------------------------------------------------
// Deal editor
// ---------------------------------------------------------------------------
function DealEditor({ draft, others, onCancel, onSaved }: { draft: Draft; others: Deal[]; onCancel: () => void; onSaved: () => void }) {
  const [d, setD] = useState<Draft>(draft);
  const [slugTouched, setSlugTouched] = useState(!!draft.id);
  const [saving, setSaving] = useState(false);
  const [section, setSection] = useState('top');
  const c = d.content;
  const setC = <K extends keyof DealContent>(key: K) => (v: DealContent[K]) => setD(prev => ({ ...prev, content: { ...prev.content, [key]: v } }));
  const discount = d.regular_price > d.price && d.price > 0 ? Math.round((1 - d.price / d.regular_price) * 100) : 0;
  const follow = (id: string) => ({ onFocusCapture: () => setSection(id) });
  const related = others.filter(o => o.active && o.slug !== d.slug).slice(0, 3);
  const autoSlug = (p: Draft) => slugify(d.kind === 'economy' ? `${p.from_city} ${p.to_city || p.city}` : `${p.city} ${p.cabin} class`);
  const set = (patch: Partial<Draft>) => setD(prev => {
    const next = { ...prev, ...patch };
    return slugTouched ? next : { ...next, slug: autoSlug(next) };
  });

  async function save() {
    if (!d.city.trim()) return toast('Enter the card title (the destination, e.g. "Dubai").', 'error');
    if (!d.slug) return toast('Enter the web address for the page.', 'error');
    if (!d.price) return toast('Enter the starting price.', 'error');
    setSaving(true);
    try {
      const tidy = (l: string[]) => l.map(s => s.trim()).filter(Boolean);
      const content: DealContent = {
        ...c,
        airlines: tidy(c.airlines), highlights: tidy(c.highlights), inclusions: tidy(c.inclusions), exclusions: tidy(c.exclusions), notes: tidy(c.notes),
      };
      const { id, ...rest } = d;
      const body = { ...rest, content };
      if (id) await api(`/api/admin/deals/${id}`, { method: 'PATCH', body: JSON.stringify(body) });
      else await api('/api/admin/deals', { method: 'POST', body: JSON.stringify(body) });
      toast(d.active ? 'Saved. The website updates within a minute.' : 'Saved (hidden from the website).');
      onSaved();
    } catch (err) {
      toast((err as Error).message, 'error');
    } finally {
      setSaving(false);
    }
  }

  return (
    <EditorWithPreview kind="deal" payload={{ item: d, related, section }} previewTitle={`Preview · ${dealPath(d.kind, d.slug || '…')}`}>
      <div className="offer-editor">
        <div className="card" {...follow('top')}>
          <div className="card-title">
            {d.id ? `Edit ${d.city || 'deal'}` : 'New deal'}
            <span className="badge">{d.kind === 'economy' ? 'Economy' : 'Business'} card</span>
          </div>
          <div className="offer-grid">
            <Field label="Card title (destination)" value={d.city} placeholder="e.g. Dubai" onChange={v => set({ city: v })} />
            <div className="form-group">
              <label className="form-label">Page address</label>
              <div className="dest-slug">
                <span>{d.kind === 'economy' ? '/economy/deals/' : '/deals/'}</span>
                <input type="text" className="form-input" value={d.slug} onChange={e => { setSlugTouched(true); setD({ ...d, slug: slugify(e.target.value) }); }} />
              </div>
            </div>
            <ImageField value={d.image_url} onChange={v => setD(prev => ({ ...prev, image_url: v }))} />
            <Field label="From (airport code)" value={d.from_code} placeholder="BOM" onChange={v => set({ from_code: v.toUpperCase().slice(0, 4) })} />
            <Field label="From (city)" value={d.from_city} placeholder="Mumbai" onChange={v => set({ from_city: v })} />
            <Field label="To (airport code)" value={d.to_code} placeholder="DXB" onChange={v => set({ to_code: v.toUpperCase().slice(0, 4) })} />
            <Field label="To (city)" value={d.to_city} placeholder="Dubai" onChange={v => set({ to_city: v })} />
            <div className="form-group">
              <label className="form-label">Trip</label>
              <select className="form-input" value={d.trip} onChange={e => setD({ ...d, trip: e.target.value })}>
                {TRIP_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Cabin</label>
              <select className="form-input" value={d.cabin} onChange={e => set({ cabin: e.target.value })}>
                {CABINS.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <Field label="Starting price (₹ per person)" value={d.price ? String(d.price) : ''} placeholder="e.g. 9999" onChange={v => setD({ ...d, price: num(v) })} />
            <Field label="Usual price (₹, shown crossed out)" value={d.regular_price ? String(d.regular_price) : ''} placeholder="e.g. 14500" onChange={v => setD({ ...d, regular_price: num(v) })} />
            <div className="form-group">
              <label className="form-label">Badge</label>
              <div className="dest-badge-row">
                <input type="text" className="form-input" value={d.badge} placeholder={d.kind === 'economy' ? 'e.g. Hot Deal' : 'e.g. 49% OFF'} onChange={e => setD({ ...d, badge: e.target.value })} />
                {discount > 0 && `${discount}% OFF` !== d.badge && (
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => setD({ ...d, badge: `${discount}% OFF` })}>Use {discount}% OFF</button>
                )}
              </div>
            </div>
            {d.kind === 'business' && (
              <Field label="Line under the city on the card" value={d.tagline} placeholder="Save 25–60%* on Business Class" onChange={v => setD({ ...d, tagline: v })} />
            )}
          </div>
          <div className="dest-price-preview">
            Card shows: <strong>{d.from_code || '—'} → {d.to_code || '—'}</strong> · {d.trip} · <strong>{formatINR(d.price)}</strong>
            {d.regular_price > d.price && <> · usual <s>{formatINR(d.regular_price)}</s></>}
          </div>
          <label className="offer-switch">
            <input type="checkbox" checked={d.active} onChange={e => setD({ ...d, active: e.target.checked })} />
            <span>Show this deal on the website</span>
          </label>
        </div>

        <div className="card" {...follow('overview')}>
          <div className="card-title">Page header &amp; overview</div>
          <div className="offer-grid">
            <Field label="Page heading" value={c.title} placeholder="e.g. Mumbai to Dubai Flights" onChange={setC('title')} wide />
            <div className="form-group offer-wide">
              <label className="form-label">Introduction</label>
              <textarea className="form-input" rows={4} value={c.intro} onChange={e => setC('intro')(e.target.value)} />
            </div>
          </div>
          <div className="offer-sub">Key facts (flight time, baggage, visa, best time…)</div>
          <Rows
            items={c.facts}
            onChange={setC('facts')}
            blank={() => ({ label: '', value: '' })}
            addLabel="Add fact"
            max={12}
            render={(f, setF) => (
              <>
                <Field label="Label" value={f.label} placeholder="Flight time" onChange={v => setF({ ...f, label: v })} />
                <Field label="Value" value={f.value} placeholder="About 3 h, non-stop" onChange={v => setF({ ...f, value: v })} />
              </>
            )}
          />
        </div>

        <div className="card" {...follow('fares')}>
          <div className="card-title">Fare options</div>
          <p className="offer-hint">The first fare is marked “Lowest”. Each has its own Select button that opens WhatsApp with the fare name.</p>
          <Rows
            items={c.fares}
            onChange={setC('fares')}
            blank={() => ({ name: '', detail: '', price: 0 })}
            addLabel="Add fare"
            max={8}
            render={(f, setF) => (
              <>
                <Field label="Fare name" value={f.name} placeholder="Saver" onChange={v => setF({ ...f, name: v })} />
                <Field label="Price (₹)" value={f.price ? String(f.price) : ''} onChange={v => setF({ ...f, price: num(v) })} />
                <Field label="What it includes" value={f.detail} placeholder="7 kg cabin, 20 kg check-in" onChange={v => setF({ ...f, detail: v })} wide />
              </>
            )}
          />
        </div>

        <div className="card" {...follow('destination')}>
          <div className="card-title">Airlines &amp; destination</div>
          <div className="offer-grid">
            <LinesField label="Airlines on this route" hint="one per line" value={c.airlines} onChange={setC('airlines')} rows={5} />
            <LinesField label="Top things to do" hint="one per line" value={c.highlights} onChange={setC('highlights')} rows={5} />
          </div>
        </div>

        <div className="card" {...follow('included')}>
          <div className="card-title">What&apos;s included</div>
          <div className="offer-grid">
            <LinesField label="Fare includes" hint="one per line" value={c.inclusions} onChange={setC('inclusions')} rows={6} />
            <LinesField label="Not included" hint="one per line" value={c.exclusions} onChange={setC('exclusions')} rows={5} />
          </div>
        </div>

        <div className="card" {...follow('faq')}>
          <div className="card-title">Questions &amp; notes</div>
          <Rows
            items={c.faqs}
            onChange={setC('faqs')}
            blank={() => ({ q: '', a: '' })}
            addLabel="Add question"
            max={12}
            render={(f, setF) => (
              <>
                <Field label="Question" value={f.q} onChange={v => setF({ ...f, q: v })} wide />
                <div className="form-group offer-wide">
                  <label className="form-label">Answer</label>
                  <textarea className="form-input" rows={3} value={f.a} onChange={e => setF({ ...f, a: e.target.value })} />
                </div>
              </>
            )}
          />
          <div className="offer-grid" style={{ marginTop: 14 }}>
            <LinesField label="Good to know" hint="one per line" value={c.notes} onChange={setC('notes')} rows={4} />
          </div>
        </div>

        <div className="btn-row offer-save-bar">
          <button type="button" className="btn btn-gold" disabled={saving} onClick={save}>{saving ? 'Saving…' : 'Save deal'}</button>
          <button type="button" className="btn btn-outline" disabled={saving} onClick={onCancel}>Cancel</button>
          {d.id && d.active && <a className="btn btn-outline" href={dealPath(d.kind, d.slug)} target="_blank" rel="noopener noreferrer">Open live page ↗</a>}
        </div>
      </div>
    </EditorWithPreview>
  );
}

// ---------------------------------------------------------------------------
// Deal list
// ---------------------------------------------------------------------------
export default function DealsManager({ kind }: { kind: DealKind }) {
  const panelId = `${kind}-deals`;
  const [items, setItems] = useState<Deal[] | null>(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<Draft | null>(null);

  const load = useCallback(async () => {
    if (!sessionStorage.getItem(TOKEN_KEY)) return;
    try {
      setError('');
      const data = await api('/api/admin/deals');
      setItems((data.deals as Deal[]).filter(d => d.kind === kind));
    } catch (err) {
      setError((err as Error).message);
    }
  }, [kind]);

  useEffect(() => {
    load();
    return onPanelOpen(panelId, load);
  }, [load, panelId]);

  const list = (items || []).slice().sort((a, b) => a.sort - b.sort || a.city.localeCompare(b.city));

  async function patch(d: Deal, body: Record<string, unknown>, ok: string) {
    try {
      await api(`/api/admin/deals/${d.id}`, { method: 'PATCH', body: JSON.stringify(body) });
      toast(ok);
      load();
    } catch (err) {
      toast((err as Error).message, 'error');
    }
  }

  async function move(i: number, dir: number) {
    const next = list.slice();
    const [x] = next.splice(i, 1);
    next.splice(i + dir, 0, x);
    try {
      await Promise.all(next.map((d, k) => (d.sort !== (k + 1) * 10 ? api(`/api/admin/deals/${d.id}`, { method: 'PATCH', body: JSON.stringify({ sort: (k + 1) * 10 }) }) : null)));
      load();
    } catch (err) {
      toast((err as Error).message, 'error');
    }
  }

  async function remove(d: Deal) {
    if (!window.confirm(`Delete the "${d.city}" deal and its page? This cannot be undone.\n\nTip: use "Hide" instead to take it off the website but keep it.`)) return;
    try {
      await api(`/api/admin/deals/${d.id}`, { method: 'DELETE' });
      toast('Deal deleted.');
      load();
    } catch (err) {
      toast((err as Error).message, 'error');
    }
  }

  if (editing) {
    return <DealEditor draft={editing} others={list} onCancel={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />;
  }

  return (
    <div className="card">
      <div className="card-title">
        <span>{kind === 'economy' ? 'Economy deals' : 'Business deals'}</span>
        <button type="button" className="btn btn-gold btn-sm" onClick={() => setEditing(blankDraft(kind, (list.length + 1) * 10))}>+ New deal</button>
      </div>
      <p className="offer-hint">
        The deal cards on the {PAGE_NAME[kind]}. Each card opens its own page with fare options, airlines, inclusions and questions.
        Use <strong>Copy</strong> to start a new route from an existing one.
      </p>
      {error && <div className="offer-error">{error} <button type="button" className="btn btn-outline btn-sm" onClick={load}>Try again</button></div>}
      {!items && !error && <div className="offer-empty">Loading deals…</div>}
      {items && list.length === 0 && <div className="offer-empty">No deals yet. Press “+ New deal” to add one.</div>}
      <div className="offer-list">
        {list.map((d, i) => (
          <div className="offer-item dest-item" key={d.id}>
            <div className="dest-thumb" style={d.image_url ? { backgroundImage: `url("${d.image_url.replace(/"/g, '%22')}")` } : undefined} />
            <div className="offer-item-main">
              <div className="offer-item-name">
                {d.city}
                <span className={`offer-status ${d.active ? 'live' : 'off'}`}>{d.active ? 'On website' : 'Hidden'}</span>
                {d.badge && <span className="offer-status scheduled">{d.badge}</span>}
              </div>
              <div className="offer-item-meta">
                {d.from_code} → {d.to_code} · {d.cabin} · {d.trip} · {formatINR(d.price)}
                {d.regular_price > d.price && <> (usual {formatINR(d.regular_price)})</>} · {d.content.fares.length} fare(s) · {dealPath(d.kind, d.slug)}
              </div>
            </div>
            <div className="offer-item-actions">
              <button type="button" className="btn btn-outline btn-sm" disabled={i === 0} onClick={() => move(i, -1)} title="Move earlier on the website">↑</button>
              <button type="button" className="btn btn-outline btn-sm" disabled={i === list.length - 1} onClick={() => move(i, 1)} title="Move later on the website">↓</button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditing({ ...d, content: structuredClone(d.content) })}>Edit</button>
              {d.active && <a className="btn btn-outline btn-sm" href={dealPath(d.kind, d.slug)} target="_blank" rel="noopener noreferrer">View ↗</a>}
              <button type="button" className="btn btn-outline btn-sm" onClick={() => patch(d, { active: !d.active }, d.active ? 'Hidden from the website.' : 'Shown on the website.')}>{d.active ? 'Hide' : 'Show'}</button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                title="Start a new deal from this one"
                onClick={() => setEditing({ ...d, id: null, slug: `${d.slug}-copy`, city: `${d.city} (copy)`, active: false, sort: (list.length + 1) * 10, content: structuredClone(d.content) })}
              >Copy</button>
              <button type="button" className="btn btn-danger btn-sm" onClick={() => remove(d)} aria-label="Delete">✕</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
