'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// Live preview beside the admin editors: shows the unsaved draft exactly as the website page will look.
// The page is drawn by /preview/<kind> in an iframe (same website), which receives the draft by postMessage.

type Device = 'desktop' | 'mobile';
const SIZES: Record<Device, { w: number; h: number }> = { desktop: { w: 1280, h: 860 }, mobile: { w: 390, h: 844 } };

export function LivePreview({ kind, payload, onClose, title = 'Live preview' }: {
  kind: 'destination' | 'deal' | 'offer';
  payload: unknown;
  onClose: () => void;
  title?: string;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const latest = useRef(payload);
  // On a phone, start with the phone view
  const [device, setDevice] = useState<Device>(() => (typeof window !== 'undefined' && window.innerWidth < 820 ? 'mobile' : 'desktop'));
  const [scale, setScale] = useState(0.4);
  const [ready, setReady] = useState(false);
  latest.current = payload;

  const send = () => frame.current?.contentWindow?.postMessage({ type: 'sv-preview', kind, payload: latest.current }, window.location.origin);

  // The preview page says when it is ready for the first draft
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return;
      if (e.data?.type === 'sv-preview-ready') { setReady(true); send(); }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind]);

  // Send each change, a moment after typing stops
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(send, 120);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payload, ready]);

  // Fit the page into the panel
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const fit = () => {
      const size = SIZES[device];
      const pad = device === 'mobile' ? 48 : 0;
      setScale(Math.min(1, (el.clientWidth - pad) / size.w, device === 'mobile' ? (el.clientHeight - pad) / size.h : 1));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [device]);

  const size = SIZES[device];

  return (
    <div className="lp" role="region" aria-label={title}>
      <div className="lp-head">
        <div className="lp-title">
          <span className="lp-dot" />
          {title}
        </div>
        <div className="seg" role="tablist" aria-label="Device">
          {(['desktop', 'mobile'] as Device[]).map(d => (
            <button key={d} type="button" role="tab" aria-selected={device === d} className={device === d ? 'seg-btn active' : 'seg-btn'} onClick={() => setDevice(d)}>
              {d === 'desktop' ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="20" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M11 18h2" /></svg>
              )}
              <span>{d === 'desktop' ? 'Desktop' : 'Phone'}</span>
            </button>
          ))}
          <span className="seg-glider" style={{ transform: device === 'mobile' ? 'translateX(100%)' : 'none' }} />
        </div>
        <button type="button" className="icon-btn" onClick={onClose} title="Close preview" aria-label="Close preview">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <div ref={stage} className={`lp-stage lp-${device}`}>
        <div
          className="lp-device"
          style={device === 'desktop' ? undefined : { width: size.w * scale, height: size.h * scale }}
        >
          <iframe
            ref={frame}
            title={title}
            src={`/preview/${kind}`}
            style={{ width: size.w, height: device === 'desktop' ? `calc((100% / ${scale}))` : size.h, transform: `scale(${scale})` }}
          />
        </div>
      </div>
      <div className="lp-foot">Unsaved changes show here as you type. Links are switched off in the preview.</div>
    </div>
  );
}

/**
 * Editor form with the live preview beside it (wide screens) or as a sheet over it (narrow screens).
 * `payload` is what the preview page draws; include `section` to scroll the preview to the part being edited.
 */
export function EditorWithPreview({ kind, payload, children, previewTitle }: {
  kind: 'destination' | 'deal' | 'offer';
  payload: unknown;
  children: React.ReactNode;
  previewTitle?: string;
}) {
  const [open, setOpen] = useState(false);
  // Open beside the form by default on wide screens
  useEffect(() => { if (window.innerWidth >= 1280) setOpen(true); }, []);
  return (
    <div className={open ? 'ed ed-open' : 'ed'}>
      <div className="ed-form">{children}</div>
      {open && (
        <div className="ed-preview">
          <LivePreview kind={kind} payload={payload} title={previewTitle} onClose={() => setOpen(false)} />
        </div>
      )}
      {!open && (
        <button type="button" className="preview-fab" onClick={() => setOpen(true)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
          Live preview
        </button>
      )}
    </div>
  );
}
