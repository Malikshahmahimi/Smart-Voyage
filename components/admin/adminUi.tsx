'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { placeGlider, watchGlider } from '@/lib/admin/glider';

// Shared helpers for the React panels on the admin page (Monthly Offers, Destinations).

export const TOKEN_KEY = 'sv_admin_token';

/** Calls an admin API route with the stored login token. Returns the JSON body or throws a readable error. */
export async function api(path: string, init: RequestInit = {}) {
  const token = sessionStorage.getItem(TOKEN_KEY) || '';
  const isForm = init.body instanceof FormData;
  const res = await fetch(path, {
    ...init,
    headers: { ...(isForm ? {} : { 'Content-Type': 'application/json' }), Authorization: 'Bearer ' + token, ...(init.headers || {}) },
  });
  if (res.status === 401) {
    window.dispatchEvent(new Event('sv-admin-unauthorized'));
    throw new Error('Your session has expired. Please log in again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data;
}

export function toast(msg: string, type: 'success' | 'error' = 'success') {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.className = 'toast ' + type;
  void el.offsetWidth; // restart the "Dynamic Island" opening animation
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}
let toastTimer: ReturnType<typeof setTimeout> | undefined;

/** Runs `load` when the given admin panel is opened (the page's tab code fires "sv-admin-panel"). */
export function onPanelOpen(panelId: string, load: () => void) {
  const handler = (e: Event) => { if ((e as CustomEvent).detail === panelId) load(); };
  window.addEventListener('sv-admin-panel', handler);
  // Also load in the background right after sign-in, so the tab opens instantly
  window.addEventListener('sv-admin-ready', load);
  return () => {
    window.removeEventListener('sv-admin-panel', handler);
    window.removeEventListener('sv-admin-ready', load);
  };
}

/** Pill group with the sliding liquid-glass highlight (same as the admin sidebar). */
export function GlassPills<T extends string>({ items, value, onChange, className = 'dest-tabs' }: {
  items: { key: T; label: React.ReactNode }[]; value: T; onChange: (key: T) => void; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => { placeGlider(ref.current); }, [value, items.length]);
  useEffect(() => watchGlider(ref.current), []);
  return (
    <div className={className} ref={ref} role="tablist">
      <span className="pill-glider" aria-hidden="true" />
      {items.map(it => (
        <button key={it.key} type="button" role="tab" aria-selected={it.key === value} className={it.key === value ? 'lead-pill active' : 'lead-pill'} onClick={() => onChange(it.key)}>
          {it.label}
        </button>
      ))}
    </div>
  );
}

type Setter<T> = (v: T) => void;

export function Field({ label, value, onChange, placeholder, wide, type = 'text' }: {
  label: string; value: string; onChange: Setter<string>; placeholder?: string; wide?: boolean; type?: string;
}) {
  return (
    <div className={wide ? 'form-group offer-wide' : 'form-group'}>
      <label className="form-label">{label}</label>
      <input type={type} className="form-input" value={value} placeholder={placeholder} onChange={e => onChange(e.target.value)} />
    </div>
  );
}

/** A list of short texts edited as one line each. Empty lines are dropped when the box loses focus. */
export function LinesField({ label, value, onChange, rows = 4, hint }: { label: string; value: string[]; onChange: Setter<string[]>; rows?: number; hint?: string }) {
  return (
    <div className="form-group offer-wide">
      <label className="form-label">{label}{hint ? <span className="offer-label-hint"> — {hint}</span> : null}</label>
      <textarea
        className="form-input"
        rows={rows}
        value={value.join('\n')}
        onChange={e => onChange(e.target.value.split('\n'))}
        onBlur={e => onChange(e.target.value.split('\n').map(s => s.trim()).filter(Boolean))}
      />
    </div>
  );
}

/** Editable list of rows with add / remove / move buttons. */
export function Rows<T>({ items, onChange, blank, render, addLabel, max = 20 }: {
  items: T[]; onChange: Setter<T[]>; blank: () => T; render: (item: T, set: Setter<T>, i: number) => React.ReactNode; addLabel: string; max?: number;
}) {
  const set = (i: number) => (v: T) => onChange(items.map((x, j) => (j === i ? v : x)));
  const move = (i: number, d: number) => {
    const next = items.slice();
    const [x] = next.splice(i, 1);
    next.splice(i + d, 0, x);
    onChange(next);
  };
  return (
    <div className="offer-rows">
      {items.map((item, i) => (
        <div className="offer-row" key={i}>
          <div className="offer-row-fields">{render(item, set(i), i)}</div>
          <div className="offer-row-actions">
            <button type="button" className="btn btn-outline btn-sm" disabled={i === 0} onClick={() => move(i, -1)} title="Move up">↑</button>
            <button type="button" className="btn btn-outline btn-sm" disabled={i === items.length - 1} onClick={() => move(i, 1)} title="Move down">↓</button>
            <button type="button" className="btn btn-danger btn-sm" onClick={() => onChange(items.filter((_, j) => j !== i))} title="Remove">✕</button>
          </div>
        </div>
      ))}
      {items.length < max && (
        <button type="button" className="btn btn-outline btn-sm" onClick={() => onChange([...items, blank()])}>+ {addLabel}</button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Photo picker: upload a file or paste a link
// ---------------------------------------------------------------------------
/** Uploads a picture and returns its public address. */
export async function uploadImage(file: File, folder: 'destinations' | 'offers' = 'destinations'): Promise<string> {
  const form = new FormData();
  form.append('file', file);
  form.append('folder', folder);
  const { url } = await api('/api/admin/uploads', { method: 'POST', body: form });
  return url;
}

export function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  async function upload(file: File) {
    if (file.size > 5 * 1024 * 1024) return toast('The photo is larger than 5 MB. Please use a smaller one.', 'error');
    setBusy(true);
    try {
      onChange(await uploadImage(file));
      toast('Photo uploaded. Save the destination to keep it.');
    } catch (err) {
      toast((err as Error).message, 'error');
    } finally {
      setBusy(false);
      if (input.current) input.current.value = '';
    }
  }
  return (
    <div className="form-group offer-wide">
      <label className="form-label">Photo (card and page header)</label>
      <div className="dest-image-field">
        <div className="dest-image-preview" style={value ? { backgroundImage: `url("${value.replace(/"/g, '%22')}")` } : undefined}>
          {!value && <span>No photo</span>}
        </div>
        <div className="dest-image-controls">
          <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={e => e.target.files?.[0] && upload(e.target.files[0])} />
          <button type="button" className="btn btn-gold btn-sm" disabled={busy} onClick={() => input.current?.click()}>{busy ? 'Uploading…' : 'Upload photo'}</button>
          <input type="text" className="form-input" placeholder="…or paste an image link (https://…)" value={value} onChange={e => onChange(e.target.value.trim())} />
          <span className="offer-hint">JPG, PNG or WebP up to 5 MB. Landscape photos (about 1600 × 1000) look best.</span>
        </div>
      </div>
    </div>
  );
}

