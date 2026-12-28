'use client';

import { useCallback, useEffect, useState } from 'react';
import { api, Field, GlassPills, LinesField, onPanelOpen, Rows, toast, TOKEN_KEY } from './adminUi';
import { EditorWithPreview } from './LivePreview';
import PosterField from './PosterField';
import { cleanOfferContent, DEFAULT_OFFER, offerProblem, HOTEL_TAG_STYLES, MAX_LIVE_OFFERS, PACKAGE_STYLES, type Offer, type OfferContent, type OfferMode, type OfferPackage, type OfferPosterContent } from '@/lib/offers';

// Admin "Monthly Offers" tab: list, create (copy), edit, switch on/off and delete offers.
// Talks to /api/admin/offers with the admin token the login screen stored (lib/admin/index.js).

const PACKAGE_STYLE_NAMES: Record<string, string> = { saver: 'Bronze', budget: 'Copper', silver: 'Silver', gold: 'Gold' };

const todayInIndia = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
const fmtDate = (d: string | null) =>
  d ? new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

/** What each offer is doing on the website right now. */
function statusOf(offers: Offer[]) {
  const today = todayInIndia();
  const inDates = (o: Offer) => (!o.starts_on || o.starts_on <= today) && (!o.ends_on || o.ends_on >= today);
  // Same order as the website: most recently saved first
  const live = offers.filter(o => o.active && inDates(o)).sort((a, b) => b.updated_at.localeCompare(a.updated_at)).map(o => o.id);
  const total = Math.min(live.length, MAX_LIVE_OFFERS);
  return (o: Offer): { text: string; cls: string; place: number } => {
    const place = live.indexOf(o.id) + 1; // 0 = not live
    if (place > MAX_LIVE_OFFERS) return { text: `On (only the newest ${MAX_LIVE_OFFERS} show)`, cls: 'scheduled', place };
    if (place) return { text: total > 1 ? `Live · ${place} of ${total}` : 'Live on website', cls: 'live', place };
    if (!o.active) return { text: 'Off', cls: 'off', place };
    if (o.starts_on && o.starts_on > today) return { text: 'Scheduled', cls: 'scheduled', place };
    return { text: 'Ended', cls: 'off', place };
  };
}

// ---------------------------------------------------------------------------
// Offer editor
// ---------------------------------------------------------------------------
type Draft = { id: string | null; name: string; active: boolean; starts_on: string; ends_on: string; content: OfferContent };

function OfferEditor({ draft, onCancel, onSaved }: { draft: Draft; onCancel: () => void; onSaved: () => void }) {
  const [d, setD] = useState<Draft>(draft);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const c = d.content;
  const setC = <K extends keyof OfferContent>(key: K) => (v: OfferContent[K]) => setD(prev => ({ ...prev, content: { ...prev.content, [key]: v } }));

  const setPoster = (patch: Partial<OfferPosterContent>) =>
    setD(prev => ({ ...prev, content: { ...prev.content, poster: { ...prev.content.poster, ...patch } } }));

  async function save() {
    if (!d.name.trim()) return toast('Give the offer a name (for example "October Umrah offer").', 'error');
    if (d.starts_on && d.ends_on && d.starts_on > d.ends_on) return toast('The end date is before the start date.', 'error');
    const problem = offerProblem(cleanOfferContent(d.content));
    if (problem) return toast(problem, 'error');
    setSaving(true);
    try {
      const tidy = (list: string[]) => list.map(s => s.trim()).filter(Boolean);
      const content = { ...d.content, airlines: tidy(d.content.airlines), branches: tidy(d.content.branches) };
      const body = { name: d.name, active: d.active, starts_on: d.starts_on || null, ends_on: d.ends_on || null, content };
      if (d.id) await api(`/api/admin/offers/${d.id}`, { method: 'PATCH', body: JSON.stringify(body) });
      else {
        const { offer } = await api('/api/admin/offers', { method: 'POST', body: JSON.stringify(body) });
        if (d.active) await api(`/api/admin/offers/${offer.id}`, { method: 'PATCH', body: JSON.stringify({ active: true }) });
      }
      toast(d.active ? 'Offer saved. The website updates within a minute.' : 'Offer saved (switched off, not on the website).');
      onSaved();
    } catch (err) {
      toast((err as Error).message, 'error');
    } finally {
      setSaving(false);
    }
  }

  return (
    <EditorWithPreview kind="offer" payload={{ item: d.content }} previewTitle="Preview · Monthly offer section">
    <div className="offer-editor">
      <div className="card">
        <div className="card-title">
          {d.id ? 'Edit offer' : 'New offer'}
          <span className="badge">Monthly Offer</span>
        </div>
        <div className="offer-grid">
          <Field label="Offer name (only staff see this)" value={d.name} onChange={v => setD({ ...d, name: v })} placeholder="e.g. October Umrah offer" wide />
          <div className="form-group">
            <label className="form-label">Show from (optional)</label>
            <input type="date" className="form-input" value={d.starts_on} onChange={e => setD({ ...d, starts_on: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Show until (optional)</label>
            <input type="date" className="form-input" value={d.ends_on} onChange={e => setD({ ...d, ends_on: e.target.value })} />
          </div>
        </div>
        <label className="offer-switch">
          <input type="checkbox" checked={d.active} onChange={e => setD({ ...d, active: e.target.checked })} />
          <span>Show this offer on the website</span>
        </label>
        <p className="offer-hint">
          You can have several offers on at once. Visitors swipe through them, starting with the one you saved last.
          Leave the dates empty to show it until you switch it off.
        </p>
      </div>

      <div className="card">
        <div className="card-title">How do you want to make this offer?</div>
        <GlassPills<OfferMode>
          items={[{ key: 'form', label: 'Option 1 · Fill in the form' }, { key: 'poster', label: 'Option 2 · Upload a poster' }]}
          value={c.mode}
          onChange={setC('mode')}
        />
        <p className="offer-hint offer-mode-hint">
          {c.mode === 'poster'
            ? 'Upload a ready-made poster. The website adds the frame, heading and contact buttons around it.'
            : 'Fill in the dates, packages and prices. The website builds the offer section from them.'}
          {' '}You can switch at any time; what you entered in the other option is kept.
        </p>
      </div>

      {c.mode === 'poster' ? (
        <>
          <div className="card">
            <div className="card-title">Poster</div>
            <PosterField value={c.poster} onChange={setPoster} onBusy={setUploading} />
            <p className="offer-hint offer-mode-hint">Tall, square and wide posters all work. Use one at least 1000 pixels wide so the text stays sharp.</p>
          </div>
          <div className="card">
            <div className="card-title">Text beside the poster (all optional)</div>
            <div className="offer-grid">
              <Field label="Small label" value={c.label} onChange={setC('label')} placeholder="Featured Offer" />
              <Field label="Offer title" value={c.poster.title} onChange={v => setPoster({ title: v })} placeholder="e.g. Umrah in January" />
              <Field label="Subtitle" value={c.poster.subtitle} onChange={v => setPoster({ subtitle: v })} placeholder="e.g. 15 days from Mumbai" />
              <div className="form-group offer-wide">
                <label className="form-label">Short description</label>
                <textarea className="form-input" rows={3} maxLength={600} value={c.poster.text} onChange={e => setPoster({ text: e.target.value })} />
              </div>
              <LinesField label="Highlights" hint="one per line, up to 8" value={c.poster.highlights} onChange={v => setPoster({ highlights: v })} />
              <Field label="Contact person" value={c.contactName} onChange={setC('contactName')} />
              <Field label="Phone (10 digits = India)" value={c.contactPhone} onChange={setC('contactPhone')} />
            </div>
          </div>
        </>
      ) : (
      <>
      <div className="card">
        <div className="card-title">Heading</div>
        <div className="offer-grid">
          <Field label="Small label" value={c.label} onChange={setC('label')} />
          <Field label="Experience line" value={c.since} onChange={setC('since')} />
          <Field label="Big title (e.g. the month)" value={c.title} onChange={setC('title')} />
          <Field label="Subtitle" value={c.subtitle} onChange={setC('subtitle')} />
          <Field label="Route text" value={c.routeText} onChange={setC('routeText')} />
          <Field label="Route (bold)" value={c.routeCode} onChange={setC('routeCode')} />
          <div className="form-group">
            <label className="form-label">Airlines (comma separated)</label>
            <input
              type="text"
              className="form-input"
              value={c.airlines.join(',')}
              onChange={e => setC('airlines')(e.target.value.split(','))}
              onBlur={e => setC('airlines')(e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
            />
          </div>
          <Field label="Green badge" value={c.trustedText} onChange={setC('trustedText')} />
          <Field label="Trip length" value={c.durationText} onChange={setC('durationText')} />
          <Field label="Trip type" value={c.durationTag} onChange={setC('durationTag')} />
        </div>
      </div>

      <div className="card">
        <div className="card-title">Travel groups (dates)</div>
        <Rows
          items={c.groups}
          onChange={setC('groups')}
          blank={() => ({ label: `Group ${c.groups.length + 1}`, from: '', to: '' })}
          addLabel="Add group"
          max={8}
          render={(g, set) => (
            <>
              <Field label="Name" value={g.label} onChange={v => set({ ...g, label: v })} />
              <Field label="From" value={g.from} onChange={v => set({ ...g, from: v })} placeholder="14 Oct" />
              <Field label="To" value={g.to} onChange={v => set({ ...g, to: v })} placeholder="28 Oct" />
            </>
          )}
        />
      </div>

      <div className="card">
        <div className="card-title">Packages</div>
        <Rows<OfferPackage>
          items={c.packages}
          onChange={setC('packages')}
          blank={() => ({ ...structuredClone(DEFAULT_OFFER.packages[0]), name: 'New package' })}
          addLabel="Add package"
          max={6}
          render={(p, set) => (
            <div className="offer-package">
              <div className="offer-grid">
                <Field label="Package name" value={p.name} onChange={v => set({ ...p, name: v })} />
                <Field label="Under the name" value={p.duration} onChange={v => set({ ...p, duration: v })} />
                <div className="form-group">
                  <label className="form-label">Colour</label>
                  <select className="form-input" value={p.style} onChange={e => set({ ...p, style: e.target.value as OfferPackage['style'] })}>
                    {PACKAGE_STYLES.map(s => <option key={s} value={s}>{PACKAGE_STYLE_NAMES[s]}</option>)}
                  </select>
                </div>
              </div>
              <div className="offer-sub">Prices</div>
              <Rows
                items={p.prices}
                onChange={v => set({ ...p, prices: v })}
                blank={() => ({ label: '', price: '' })}
                addLabel="Add price"
                max={8}
                render={(r, setR) => (
                  <>
                    <Field label="Room" value={r.label} onChange={v => setR({ ...r, label: v })} placeholder="4 Bed" />
                    <Field label="Price" value={r.price} onChange={v => setR({ ...r, price: v })} placeholder="₹81,786/-" />
                  </>
                )}
              />
              <div className="offer-sub">Hotels</div>
              <Rows
                items={p.hotels}
                onChange={v => set({ ...p, hotels: v })}
                blank={() => ({ city: 'Madina Hotel', name: '', tag: '', tagStyle: 'distance' as const })}
                addLabel="Add hotel"
                max={4}
                render={(h, setH) => (
                  <>
                    <Field label="City" value={h.city} onChange={v => setH({ ...h, city: v })} />
                    <Field label="Hotel" value={h.name} onChange={v => setH({ ...h, name: v })} />
                    <Field label="Tag" value={h.tag} onChange={v => setH({ ...h, tag: v })} placeholder="500 Mtr" />
                    <div className="form-group">
                      <label className="form-label">Tag look</label>
                      <select className="form-input" value={h.tagStyle} onChange={e => setH({ ...h, tagStyle: e.target.value as typeof h.tagStyle })}>
                        {HOTEL_TAG_STYLES.map(s => <option key={s} value={s}>{s === 'free-bus' ? 'Green (e.g. Free Bus)' : 'Plain (e.g. distance)'}</option>)}
                      </select>
                    </div>
                  </>
                )}
              />
            </div>
          )}
        />
      </div>

      <div className="card">
        <div className="card-title">Child prices</div>
        <div className="offer-grid">
          <Field label="Box title" value={c.childTitle} onChange={setC('childTitle')} />
        </div>
        <Rows
          items={c.children}
          onChange={setC('children')}
          blank={() => ({ icon: '', age: 'Child', range: '', price: '', sameAsAdult: false })}
          addLabel="Add child price"
          max={8}
          render={(k, set) => (
            <>
              <Field label="Who" value={k.age} onChange={v => set({ ...k, age: v })} />
              <Field label="Ages" value={k.range} onChange={v => set({ ...k, range: v })} placeholder="(2–5 yrs)" />
              <Field label="Price" value={k.price} onChange={v => set({ ...k, price: v })} />
              <label className="offer-switch small">
                <input type="checkbox" checked={k.sameAsAdult} onChange={e => set({ ...k, sameAsAdult: e.target.checked })} />
                <span>Highlight</span>
              </label>
            </>
          )}
        />
      </div>

      <div className="card">
        <div className="card-title">What&apos;s included</div>
        <div className="offer-grid">
          <Field label="Box title" value={c.inclusionsTitle} onChange={setC('inclusionsTitle')} wide />
        </div>
        <Rows
          items={c.inclusions}
          onChange={setC('inclusions')}
          blank={() => ({ icon: '', text: '' })}
          addLabel="Add item"
          max={16}
          render={(x, set) => (
            <>
              <Field label="Text" value={x.text} onChange={v => set({ ...x, text: v })} />
            </>
          )}
        />
      </div>

      <div className="card">
        <div className="card-title">Contact &amp; branches</div>
        <div className="offer-grid">
          <Field label="Contact person" value={c.contactName} onChange={setC('contactName')} />
          <Field label="Under the name" value={c.contactLabel} onChange={setC('contactLabel')} />
          <Field label="Phone (10 digits = India)" value={c.contactPhone} onChange={setC('contactPhone')} />
          <Field label="Support badge" value={c.supportText} onChange={setC('supportText')} />
          <div className="form-group offer-wide">
            <label className="form-label">Branches (one per line)</label>
            <textarea
              className="form-input"
              rows={4}
              value={c.branches.join('\n')}
              onChange={e => setC('branches')(e.target.value.split('\n').map(s => s.trimStart()))}
              onBlur={e => setC('branches')(e.target.value.split('\n').map(s => s.trim()).filter(Boolean))}
            />
          </div>
        </div>
      </div>

      </>
      )}

      <div className="btn-row offer-save-bar">
        <button type="button" className="btn btn-gold" disabled={saving || uploading} onClick={save}>{saving ? 'Saving…' : uploading ? 'Uploading…' : 'Save offer'}</button>
        <button type="button" className="btn btn-outline" disabled={saving} onClick={onCancel}>Cancel</button>
      </div>
    </div>
    </EditorWithPreview>
  );
}

// ---------------------------------------------------------------------------
// Offer list
// ---------------------------------------------------------------------------
export default function OffersManager() {
  const [offers, setOffers] = useState<Offer[] | null>(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<Draft | null>(null);

  const load = useCallback(async () => {
    if (!sessionStorage.getItem(TOKEN_KEY)) return; // not logged in yet
    try {
      setError('');
      const data = await api('/api/admin/offers');
      setOffers(data.offers);
    } catch (err) {
      setError((err as Error).message);
    }
  }, []);

  useEffect(() => {
    load();
    return onPanelOpen('monthly-offers', load);
  }, [load]);

  const draftFrom = (o: Offer | null, copy = false): Draft => ({
    id: o && !copy ? o.id : null,
    name: o ? (copy ? `Copy of ${o.name}` : o.name) : 'New offer',
    active: o && !copy ? o.active : false,
    starts_on: o && !copy ? o.starts_on || '' : '',
    ends_on: o && !copy ? o.ends_on || '' : '',
    content: cleanOfferContent(o ? o.content : DEFAULT_OFFER), // fills in fields that older offers do not have
  });

  async function toggle(o: Offer) {
    try {
      await api(`/api/admin/offers/${o.id}`, { method: 'PATCH', body: JSON.stringify({ active: !o.active }) });
      toast(o.active ? 'Offer switched off.' : 'Offer switched on. The website updates within a minute.');
      load();
    } catch (err) {
      toast((err as Error).message, 'error');
    }
  }

  /** Saving an offer again makes it the newest, and the newest one comes first on the website. */
  async function showFirst(o: Offer) {
    try {
      await api(`/api/admin/offers/${o.id}`, { method: 'PATCH', body: JSON.stringify({ active: true }) });
      toast(`“${o.name}” now shows first. The website updates within a minute.`);
      load();
    } catch (err) {
      toast((err as Error).message, 'error');
    }
  }

  async function remove(o: Offer) {
    if (!window.confirm(`Delete "${o.name}"? This cannot be undone.`)) return;
    try {
      await api(`/api/admin/offers/${o.id}`, { method: 'DELETE' });
      toast('Offer deleted.');
      load();
    } catch (err) {
      toast((err as Error).message, 'error');
    }
  }

  if (editing) {
    return <OfferEditor draft={editing} onCancel={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />;
  }

  const status = offers ? statusOf(offers) : null;
  const live = offers && status ? offers.find(o => status(o).place === 1) : null;
  // Live offers on top, in website order; the rest stay newest first
  const sorted = offers && status ? [...offers].sort((a, b) => (status(a).place || 999) - (status(b).place || 999)) : [];

  return (
    <div className="card">
      <div className="card-title">
        <span>Monthly Offers</span>
        <button type="button" className="btn btn-gold btn-sm" onClick={() => setEditing(draftFrom(live || offers?.[0] || null, true))}>
          + New offer
        </button>
      </div>
      <p className="offer-hint">
        The offers on the Business and Economy pages. Switch on as many as you like (up to {MAX_LIVE_OFFERS}): visitors swipe through
        them in the order below. To start next month&apos;s offer, press <strong>Copy</strong>, change the dates and prices, switch it on and save.
      </p>
      {error && <div className="offer-error">{error} <button type="button" className="btn btn-outline btn-sm" onClick={load}>Try again</button></div>}
      {!offers && !error && <div className="offer-empty">Loading offers…</div>}
      {offers && !offers.length && <div className="offer-empty">No offers yet. Press “+ New offer” to create one.</div>}
      {offers && status && offers.length > 0 && (
        <div className="offer-list">
          {sorted.map(o => {
            const s = status(o);
            return (
              <div className="offer-item" key={o.id}>
                <div className="offer-item-main">
                  <div className="offer-item-name">
                    {o.name} <span className={`offer-status ${s.cls}`}>{s.text}</span>
                  </div>
                  <div className="offer-item-meta">
                    {o.content.mode === 'poster' ? `Poster${o.content.poster.title ? ` · ${o.content.poster.title}` : ''}` : `${o.content.title} · ${o.content.subtitle}`}
                    {(o.starts_on || o.ends_on) && <> · {o.starts_on ? fmtDate(o.starts_on) : '…'} – {o.ends_on ? fmtDate(o.ends_on) : '…'}</>}
                    {' · '}saved {new Date(o.updated_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                    {o.updated_by ? ` by ${o.updated_by}` : ''}
                  </div>
                </div>
                <div className="offer-item-actions">
                  {s.place > 1 && <button type="button" className="btn btn-outline btn-sm offer-first" onClick={() => showFirst(o)}>Show first</button>}
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditing(draftFrom(o))}>Edit</button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditing(draftFrom(o, true))}>Copy</button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => toggle(o)}>{o.active ? 'Switch off' : 'Switch on'}</button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => remove(o)} aria-label={`Delete ${o.name}`}>✕</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
