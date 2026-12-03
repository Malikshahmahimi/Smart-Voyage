'use client';

import { useCallback, useEffect, useState } from 'react';
import { api, Field, GlassPills, ImageField, LinesField, onPanelOpen, Rows, toast, TOKEN_KEY } from './adminUi';
import { EditorWithPreview } from './LivePreview';
import { EMPTY_CONTENT, formatINR, slugify, type Destination, type DestinationContent, type Region } from '@/lib/destinations';

// Admin "Destinations" tab: region tabs, destination cards and each card's detail page.

type Draft = Omit<Destination, 'id' | 'updated_at' | 'updated_by' | 'sort'> & { id: string | null; sort: number };

const blankDraft = (region: string): Draft => ({
  id: null, slug: '', region, sort: 0, active: false, city: '', image_url: '', badge: '', price: 0, regular_price: 0,
  content: structuredClone(EMPTY_CONTENT),
});

// ---------------------------------------------------------------------------
// Destination editor
// ---------------------------------------------------------------------------
function DestinationEditor({ draft, regions, others, onCancel, onSaved }: { draft: Draft; regions: Region[]; others: Destination[]; onCancel: () => void; onSaved: () => void }) {
  const [d, setD] = useState<Draft>(draft);
  const [section, setSection] = useState('top');
  const related = [...others.filter(o => o.active && o.slug !== d.slug && o.region === d.region), ...others.filter(o => o.active && o.slug !== d.slug && o.region !== d.region)].slice(0, 3);
  const follow = (id: string) => ({ onFocusCapture: () => setSection(id) });
  const [slugTouched, setSlugTouched] = useState(!!draft.id);
  const [saving, setSaving] = useState(false);
  const c = d.content;
  const setC = <K extends keyof DestinationContent>(key: K) => (v: DestinationContent[K]) => setD(prev => ({ ...prev, content: { ...prev.content, [key]: v } }));
  const num = (v: string) => Math.max(0, Math.round(Number(v.replace(/[^\d]/g, '')) || 0));
  const discount = d.regular_price > d.price && d.price > 0 ? Math.round((1 - d.price / d.regular_price) * 100) : 0;

  async function save() {
    if (!d.city.trim()) return toast('Enter the card title (e.g. "Paris, France").', 'error');
    if (!d.slug) return toast('Enter the web address for the page.', 'error');
    setSaving(true);
    try {
      const tidy = (l: string[]) => l.map(s => s.trim()).filter(Boolean);
      const content: DestinationContent = {
        ...c,
        highlights: tidy(c.highlights), inclusions: tidy(c.inclusions), exclusions: tidy(c.exclusions), notes: tidy(c.notes),
        days: c.days.map(day => ({ ...day, items: tidy(day.items) })),
      };
      const body = { slug: d.slug, region: d.region, city: d.city, image_url: d.image_url, badge: d.badge, price: d.price, regular_price: d.regular_price, active: d.active, sort: d.sort, content };
      if (d.id) await api(`/api/admin/destinations/${d.id}`, { method: 'PATCH', body: JSON.stringify(body) });
      else await api('/api/admin/destinations', { method: 'POST', body: JSON.stringify(body) });
      toast(d.active ? 'Saved. The website updates within a minute.' : 'Saved (hidden from the website).');
      onSaved();
    } catch (err) {
      toast((err as Error).message, 'error');
    } finally {
      setSaving(false);
    }
  }

  return (
    <EditorWithPreview kind="destination" payload={{ item: d, related, section }} previewTitle={`Preview · /destinations/${d.slug || '…'}`}>
    <div className="offer-editor">
      <div className="card" {...follow('top')}>
        <div className="card-title">
          {d.id ? `Edit ${d.city || 'destination'}` : 'New destination'}
          <span className="badge">Card</span>
        </div>
        <div className="offer-grid">
          <Field
            label="Card title (city, country)"
            value={d.city}
            placeholder="e.g. Paris, France"
            onChange={v => setD(prev => ({ ...prev, city: v, slug: slugTouched ? prev.slug : slugify(v.split(',')[0]) }))}
          />
          <div className="form-group">
            <label className="form-label">Region tab</label>
            <select className="form-input" value={d.region} onChange={e => setD({ ...d, region: e.target.value })}>
              {regions.map(r => <option key={r.key} value={r.key}>{r.label}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Page address</label>
            <div className="dest-slug">
              <span>/destinations/</span>
              <input type="text" className="form-input" value={d.slug} onChange={e => { setSlugTouched(true); setD({ ...d, slug: slugify(e.target.value) }); }} />
            </div>
          </div>
          <ImageField value={d.image_url} onChange={v => setD(prev => ({ ...prev, image_url: v }))} />
          <Field label="Price per person (₹)" value={d.price ? String(d.price) : ''} placeholder="e.g. 135000" onChange={v => setD({ ...d, price: num(v) })} />
          <Field label="Regular price (₹, shown crossed out)" value={d.regular_price ? String(d.regular_price) : ''} placeholder="e.g. 173000" onChange={v => setD({ ...d, regular_price: num(v) })} />
          <div className="form-group">
            <label className="form-label">Badge on photo</label>
            <div className="dest-badge-row">
              <input type="text" className="form-input" value={d.badge} placeholder="e.g. 22% OFF" onChange={e => setD({ ...d, badge: e.target.value })} />
              {discount > 0 && `${discount}% OFF` !== d.badge && (
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setD({ ...d, badge: `${discount}% OFF` })}>Use {discount}% OFF</button>
              )}
            </div>
          </div>
        </div>
        <div className="dest-price-preview">
          Card shows: <strong>{formatINR(d.price)}</strong>
          {d.regular_price > d.price && <> · regular <s>{formatINR(d.regular_price)}</s></>}
        </div>
        <label className="offer-switch">
          <input type="checkbox" checked={d.active} onChange={e => setD({ ...d, active: e.target.checked })} />
          <span>Show this destination on the website</span>
        </label>
      </div>

      <div className="card" {...follow('overview')}>
        <div className="card-title">Page header &amp; overview</div>
        <div className="offer-grid">
          <Field label="Package name" value={c.title} placeholder="e.g. Paris Romance Getaway" onChange={setC('title')} />
          <Field label="Places covered" value={c.places} placeholder="Paris · Versailles · Disneyland" onChange={setC('places')} />
          <Field label="Duration" value={c.duration} placeholder="5 Nights / 6 Days" onChange={setC('duration')} />
          <div className="form-group offer-wide">
            <label className="form-label">Introduction</label>
            <textarea className="form-input" rows={4} value={c.intro} onChange={e => setC('intro')(e.target.value)} />
          </div>
        </div>
        <div className="offer-sub">Key facts (hotels, meals, transport, visa, best time…)</div>
        <Rows
          items={c.facts}
          onChange={setC('facts')}
          blank={() => ({ label: '', value: '' })}
          addLabel="Add fact"
          max={12}
          render={(f, set) => (
            <>
              <Field label="Label" value={f.label} placeholder="Hotels" onChange={v => set({ ...f, label: v })} />
              <Field label="Value" value={f.value} placeholder="4★ central hotel" onChange={v => set({ ...f, value: v })} />
            </>
          )}
        />
        <div className="offer-grid" style={{ marginTop: 14 }}>
          <LinesField label="Highlights" hint="one per line" value={c.highlights} onChange={setC('highlights')} rows={5} />
        </div>
      </div>

      <div className="card" {...follow('itinerary')}>
        <div className="card-title">Day-by-day itinerary</div>
        <Rows
          items={c.days}
          onChange={setC('days')}
          blank={() => ({ title: '', overnight: '', items: [], note: '' })}
          addLabel="Add day"
          max={30}
          render={(day, set, i) => (
            <div className="offer-package">
              <div className="offer-sub" style={{ marginTop: 0 }}>Day {String(i + 1).padStart(2, '0')}</div>
              <div className="offer-grid">
                <Field label="Title" value={day.title} placeholder="Arrival in Paris" onChange={v => set({ ...day, title: v })} />
                <Field label="Overnight in (empty on the last day)" value={day.overnight} placeholder="Paris" onChange={v => set({ ...day, overnight: v })} />
                <LinesField label="What happens" hint="one point per line" value={day.items} onChange={v => set({ ...day, items: v })} rows={4} />
                <Field label="Note (optional, shown in orange)" value={day.note} onChange={v => set({ ...day, note: v })} wide />
              </div>
            </div>
          )}
        />
      </div>

      <div className="card" {...follow('stays')}>
        <div className="card-title">Hotel stays</div>
        <Rows
          items={c.stays}
          onChange={setC('stays')}
          blank={() => ({ place: '', nights: 1 })}
          addLabel="Add stay"
          max={12}
          render={(s, set) => (
            <>
              <Field label="Place / hotel" value={s.place} onChange={v => set({ ...s, place: v })} />
              <Field label="Nights" value={String(s.nights)} onChange={v => set({ ...s, nights: num(v) })} />
            </>
          )}
        />
      </div>

      <div className="card" {...follow('inclusions')}>
        <div className="card-title">Inclusions, exclusions &amp; notes</div>
        <div className="offer-grid">
          <LinesField label="Included" hint="one per line" value={c.inclusions} onChange={setC('inclusions')} rows={8} />
          <LinesField label="Not included" hint="one per line" value={c.exclusions} onChange={setC('exclusions')} rows={6} />
          <LinesField label="Good to know" hint="one per line" value={c.notes} onChange={setC('notes')} rows={4} />
        </div>
      </div>

      <div className="btn-row offer-save-bar">
        <button type="button" className="btn btn-gold" disabled={saving} onClick={save}>{saving ? 'Saving…' : 'Save destination'}</button>
        <button type="button" className="btn btn-outline" disabled={saving} onClick={onCancel}>Cancel</button>
        {d.id && d.active && <a className="btn btn-outline" href={`/destinations/${d.slug}`} target="_blank" rel="noopener noreferrer">Open live page ↗</a>}
      </div>
    </div>
    </EditorWithPreview>
  );
}

// ---------------------------------------------------------------------------
// Region tabs manager
// ---------------------------------------------------------------------------
function RegionsEditor({ regions, counts, onChanged }: { regions: Region[]; counts: Record<string, number>; onChanged: () => void }) {
  const [names, setNames] = useState<Record<string, string>>(() => Object.fromEntries(regions.map(r => [r.key, r.label])));
  const [newLabel, setNewLabel] = useState('');
  const run = async (fn: () => Promise<unknown>, ok: string) => {
    try { await fn(); toast(ok); onChanged(); } catch (err) { toast((err as Error).message, 'error'); }
  };
  const swap = (i: number, j: number) => run(async () => {
    const a = regions[i], b = regions[j];
    await api(`/api/admin/regions/${a.key}`, { method: 'PATCH', body: JSON.stringify({ sort: b.sort === a.sort ? a.sort + (j > i ? 1 : -1) : b.sort }) });
    await api(`/api/admin/regions/${b.key}`, { method: 'PATCH', body: JSON.stringify({ sort: a.sort }) });
  }, 'Order saved.');

  return (
    <div className="card">
      <div className="card-title">Region tabs</div>
      <p className="offer-hint">The tabs above the destination cards. A tab only shows on the website when it has at least one visible destination.</p>
      <div className="offer-rows">
        {regions.map((r, i) => (
          <div className="offer-row" key={r.key}>
            <div className="offer-row-fields">
              <div className="form-group">
                <label className="form-label">Tab name · {counts[r.key] || 0} destination(s)</label>
                <input className="form-input" value={names[r.key] ?? r.label} onChange={e => setNames({ ...names, [r.key]: e.target.value })} />
              </div>
            </div>
            <div className="offer-row-actions">
              {(names[r.key] ?? r.label) !== r.label && (
                <button type="button" className="btn btn-gold btn-sm" onClick={() => run(() => api(`/api/admin/regions/${r.key}`, { method: 'PATCH', body: JSON.stringify({ label: names[r.key] }) }), 'Tab renamed.')}>Save</button>
              )}
              <button type="button" className="btn btn-outline btn-sm" disabled={i === 0} onClick={() => swap(i, i - 1)}>↑</button>
              <button type="button" className="btn btn-outline btn-sm" disabled={i === regions.length - 1} onClick={() => swap(i, i + 1)}>↓</button>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                title={counts[r.key] ? 'Move or delete its destinations first' : 'Delete tab'}
                disabled={!!counts[r.key]}
                onClick={() => window.confirm(`Delete the "${r.label}" tab?`) && run(() => api(`/api/admin/regions/${r.key}`, { method: 'DELETE' }), 'Tab deleted.')}
              >✕</button>
            </div>
          </div>
        ))}
        <div className="dest-badge-row">
          <input className="form-input" placeholder="New tab name, e.g. Central Asia" value={newLabel} onChange={e => setNewLabel(e.target.value)} />
          <button type="button" className="btn btn-outline btn-sm" disabled={!newLabel.trim()} onClick={() => run(async () => { await api('/api/admin/regions', { method: 'POST', body: JSON.stringify({ label: newLabel }) }); setNewLabel(''); }, 'Tab added.')}>+ Add tab</button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Destinations list
// ---------------------------------------------------------------------------
export default function DestinationsManager() {
  const [regions, setRegions] = useState<Region[] | null>(null);
  const [items, setItems] = useState<Destination[]>([]);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<string>('');
  const [editing, setEditing] = useState<Draft | null>(null);
  const [showRegions, setShowRegions] = useState(false);

  const load = useCallback(async () => {
    if (!sessionStorage.getItem(TOKEN_KEY)) return;
    try {
      setError('');
      const data = await api('/api/admin/destinations');
      setRegions(data.regions);
      setItems(data.destinations);
      setTab(t => (t && data.regions.some((r: Region) => r.key === t) ? t : data.regions[0]?.key || ''));
    } catch (err) {
      setError((err as Error).message);
    }
  }, []);

  useEffect(() => {
    load();
    return onPanelOpen('premium-destinations', load);
  }, [load]);

  const counts = items.reduce<Record<string, number>>((m, d) => ({ ...m, [d.region]: (m[d.region] || 0) + 1 }), {});
  const inTab = items.filter(d => d.region === tab).sort((a, b) => a.sort - b.sort || a.city.localeCompare(b.city));

  async function patch(d: Destination, body: Record<string, unknown>, ok: string) {
    try {
      await api(`/api/admin/destinations/${d.id}`, { method: 'PATCH', body: JSON.stringify(body) });
      toast(ok);
      load();
    } catch (err) {
      toast((err as Error).message, 'error');
    }
  }

  async function move(i: number, dir: number) {
    const list = inTab.map((d, k) => ({ ...d, sort: (k + 1) * 10 }));
    const [x] = list.splice(i, 1);
    list.splice(i + dir, 0, x);
    try {
      await Promise.all(list.map((d, k) => (d.sort !== (k + 1) * 10 || inTab[k]?.id !== d.id
        ? api(`/api/admin/destinations/${d.id}`, { method: 'PATCH', body: JSON.stringify({ sort: (k + 1) * 10 }) })
        : null)));
      load();
    } catch (err) {
      toast((err as Error).message, 'error');
    }
  }

  async function remove(d: Destination) {
    if (!window.confirm(`Delete "${d.city}" and its page? This cannot be undone.\n\nTip: use "Hide" instead to take it off the website but keep it.`)) return;
    try {
      await api(`/api/admin/destinations/${d.id}`, { method: 'DELETE' });
      toast('Destination deleted.');
      load();
    } catch (err) {
      toast((err as Error).message, 'error');
    }
  }

  if (editing && regions) {
    return <DestinationEditor draft={editing} regions={regions} others={items} onCancel={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />;
  }

  return (
    <>
      <div className="card">
        <div className="card-title">
          <span>Destinations</span>
          <span className="dest-head-actions">
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowRegions(s => !s)}>{showRegions ? 'Hide tabs editor' : 'Edit region tabs'}</button>
            <button
              type="button"
              className="btn btn-gold btn-sm"
              disabled={!regions?.length}
              onClick={() => {
                const next = blankDraft(tab || regions![0].key);
                next.sort = (inTab.length + 1) * 10;
                setEditing(next);
              }}
            >+ New destination</button>
          </span>
        </div>
        <p className="offer-hint">
          The “Popular destinations” cards on the Business page. Each card opens its own page with the itinerary, stays and inclusions.
          Prices are per person; the website updates within a minute of saving.
        </p>
        {error && <div className="offer-error">{error} <button type="button" className="btn btn-outline btn-sm" onClick={load}>Try again</button></div>}
        {!regions && !error && <div className="offer-empty">Loading destinations…</div>}
        {regions && regions.length === 0 && <div className="offer-empty">No region tabs yet. Use “Edit region tabs” to add one.</div>}
        {regions && regions.length > 0 && (
          <>
            <GlassPills items={regions.map(r => ({ key: r.key, label: `${r.label} (${counts[r.key] || 0})` }))} value={tab} onChange={setTab} />
            {inTab.length === 0 && <div className="offer-empty">No destinations in this tab yet.</div>}
            <div className="offer-list">
              {inTab.map((d, i) => (
                <div className="offer-item dest-item" key={d.id}>
                  <div className="dest-thumb" style={d.image_url ? { backgroundImage: `url("${d.image_url.replace(/"/g, '%22')}")` } : undefined} />
                  <div className="offer-item-main">
                    <div className="offer-item-name">
                      {d.city}
                      <span className={`offer-status ${d.active ? 'live' : 'off'}`}>{d.active ? 'On website' : 'Hidden'}</span>
                      {d.badge && <span className="offer-status scheduled">{d.badge}</span>}
                    </div>
                    <div className="offer-item-meta">
                      {d.content.title || 'No page title yet'} · {d.content.duration || '—'} · {formatINR(d.price)}
                      {d.regular_price > d.price && <> (was {formatINR(d.regular_price)})</>} · {d.content.days.length} day(s) · /destinations/{d.slug}
                    </div>
                  </div>
                  <div className="offer-item-actions">
                    <button type="button" className="btn btn-outline btn-sm" disabled={i === 0} onClick={() => move(i, -1)} title="Move left on the website">↑</button>
                    <button type="button" className="btn btn-outline btn-sm" disabled={i === inTab.length - 1} onClick={() => move(i, 1)} title="Move right on the website">↓</button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditing({ ...d, content: structuredClone(d.content) })}>Edit</button>
                    {d.active && <a className="btn btn-outline btn-sm" href={`/destinations/${d.slug}`} target="_blank" rel="noopener noreferrer">View ↗</a>}
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => patch(d, { active: !d.active }, d.active ? 'Hidden from the website.' : 'Shown on the website.')}>{d.active ? 'Hide' : 'Show'}</button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      title="Start a new destination from this one"
                      onClick={() => setEditing({ ...d, id: null, slug: `${d.slug}-copy`, city: `${d.city} (copy)`, active: false, sort: (inTab.length + 1) * 10, content: structuredClone(d.content) })}
                    >Copy</button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => remove(d)}>✕</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      {showRegions && regions && <RegionsEditor key={regions.map(r => r.key + r.label + r.sort).join()} regions={regions} counts={counts} onChanged={load} />}
    </>
  );
}
