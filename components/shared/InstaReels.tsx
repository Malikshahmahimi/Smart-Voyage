'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { INSTAGRAM_FOLLOWERS, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/social';
import { InstagramGlyph } from '@/components/shared/SocialProof';
import '@/styles/reels.css';

type Props = { codes: string[]; tone: 'business' | 'economy'; children?: React.ReactNode };

const IG_ORIGIN = 'https://www.instagram.com';

/**
 * Instagram videos in a swipeable row, shown under the hero.
 * The Instagram players are only added when the section is close to the screen, so the page
 * itself loads as fast as before. Each player grows to the height Instagram reports for it.
 */
export default function InstaReels({ codes, tone, children }: Props) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const frames = useRef<(HTMLIFrameElement | null)[]>([]);
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState<boolean[]>([]);
  const [heights, setHeights] = useState<number[]>([]);
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false, scrolls: false });

  // Add the players only when the section is about a screen away
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setNear(true); return; }
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { setNear(true); io.disconnect(); }
    }, { rootMargin: '800px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const markLoaded = useCallback((i: number) => setLoaded(prev => (prev[i] ? prev : Object.assign([...prev], { [i]: true }))), []);

  // Instagram tells the page how tall each post is
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== IG_ORIGIN) return;
      let data: unknown = e.data;
      if (typeof data === 'string') { try { data = JSON.parse(data); } catch { return; } }
      const msg = data as { type?: string; details?: { height?: number } };
      if (msg?.type !== 'MEASURE' || typeof msg.details?.height !== 'number') return;
      const i = frames.current.findIndex(f => f?.contentWindow === e.source);
      if (i < 0) return;
      const h = Math.max(320, Math.min(1100, Math.round(msg.details.height)));
      setHeights(prev => (prev[i] === h ? prev : Object.assign([...prev], { [i]: h })));
      markLoaded(i); // Instagram has drawn the post: swap the placeholder for it
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [markLoaded]);

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setEdges({ start: t.scrollLeft <= 4, end: t.scrollLeft >= max - 4, scrolls: max > 4 });
    const cards = Array.from(t.children) as HTMLElement[];
    const mid = t.scrollLeft + t.clientWidth / 2;
    let best = 0, dist = Infinity;
    cards.forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < dist) { dist = d; best = i; } });
    setActive(best);
  }, []);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    t.addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(t);
    update();
    return () => { t.removeEventListener('scroll', onScroll); ro.disconnect(); cancelAnimationFrame(raf); };
  }, [update]);

  const smooth = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth') as ScrollBehavior;
  const goTo = (i: number) => {
    const t = track.current;
    const card = t?.children[i] as HTMLElement | undefined;
    if (!t || !card) return;
    t.scrollTo({ left: card.offsetLeft - (t.clientWidth - card.offsetWidth) / 2, behavior: smooth() });
  };
  const step = (dir: 1 | -1) => goTo(Math.max(0, Math.min(codes.length - 1, active + dir)));

  return (
    <section ref={section} className={`sv-reels sv-reels--${tone}`} id={`${tone}-videos`} aria-label="Videos from our Instagram">
      {children && <div className="container sv-reels-head">{children}</div>}

      <div className="sv-reels-viewport">
        <div className="sv-reels-track" ref={track}>
          {codes.map((code, i) => (
            <div className={`sv-reel${loaded[i] ? ' is-loaded' : ''}`} key={code}>
              <div className="sv-reel-skeleton" aria-hidden="true">
                <span className="sv-reel-skel-top"><i /><b /></span>
                <span className="sv-reel-skel-media"><InstagramGlyph size={30} /></span>
                <span className="sv-reel-skel-line" />
              </div>
              {near && (
                <iframe
                  ref={el => { frames.current[i] = el; }}
                  src={`${IG_ORIGIN}/p/${code}/embed/`}
                  title={`Smart Voyage on Instagram — video ${i + 1}`}
                  loading="lazy"
                  scrolling="no"
                  allow="autoplay; encrypted-media; picture-in-picture; clipboard-write; fullscreen"
                  allowFullScreen
                  style={heights[i] ? { height: heights[i] } : undefined}
                  onLoad={() => window.setTimeout(() => markLoaded(i), 3000)} // fallback if Instagram sends no size
                />
              )}
            </div>
          ))}
        </div>

        {edges.scrolls && (
          <>
            <button type="button" className="sv-reels-arrow sv-reels-prev" onClick={() => step(-1)} disabled={edges.start} aria-label="Previous video">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button type="button" className="sv-reels-arrow sv-reels-next" onClick={() => step(1)} disabled={edges.end} aria-label="Next video">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </>
        )}
      </div>

      {edges.scrolls && (
        <div className="sv-reels-dots" role="tablist" aria-label="Choose a video">
          {codes.map((code, i) => (
            <button key={code} type="button" role="tab" aria-selected={i === active} aria-label={`Video ${i + 1}`} className={i === active ? 'is-active' : ''} onClick={() => goTo(i)} />
          ))}
        </div>
      )}

      <div className="sv-reels-follow">
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="sv-reels-follow-btn">
          <InstagramGlyph size={17} />
          <span>Follow @{INSTAGRAM_HANDLE}</span>
          <em>{INSTAGRAM_FOLLOWERS} followers</em>
        </a>
      </div>
    </section>
  );
}
