'use client';

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

// Horizontal scroll for the monthly offers when more than one is live (see HajjOffer.tsx).
// Swipe, trackpad, keyboard, arrows and dots all move it. Offers differ a lot in height, so the row
// follows the height of the offer on screen instead of leaving a gap under the short ones.

const Arrow = ({ back = false }: { back?: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={back ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
  </svg>
);

export default function OfferRail({ children }: { children: ReactNode }) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const root = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  // Which offer is on screen
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const items = Array.from(el.children) as HTMLElement[];
      const at = items.reduce((best, x, i) => (Math.abs(x.offsetLeft - el.scrollLeft) < Math.abs(items[best].offsetLeft - el.scrollLeft) ? i : best), 0);
      setActive(at);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => { el.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [count]);

  // Row height = height of the offer on screen (also after pictures load or the window is resized)
  useEffect(() => {
    const el = rail.current;
    const slide = el?.children[active] as HTMLElement | undefined;
    if (!el || !slide) return;
    const fit = () => { el.style.height = `${slide.offsetHeight}px`; };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(slide);

    // Coming from the bottom of a long offer to a short one: bring the short one into view
    const box = root.current!.getBoundingClientRect();
    if (box.top < 0 && box.top + slide.offsetHeight < window.innerHeight * 0.4) {
      window.scrollTo({ top: window.scrollY + box.top - 90, behavior: 'smooth' });
    }
    return () => watch.disconnect();
  }, [active]);

  const go = useCallback((i: number) => {
    const el = rail.current;
    const slide = el?.children[Math.max(0, Math.min(count - 1, i))] as HTMLElement | undefined;
    if (!el || !slide) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: slide.offsetLeft, behavior: calm ? 'auto' : 'smooth' });
  }, [count]);

  return (
    <div className="offer-rail-box" ref={root} role="region" aria-roledescription="carousel" aria-label="Current offers">
      <div className="offer-rail-head">
        <p className="offer-rail-count" aria-live="polite">Offer <b>{active + 1}</b> of {count}</p>
        <div className="offer-rail-arrows">
          <button type="button" aria-label="Previous offer" disabled={active === 0} onClick={() => go(active - 1)}><Arrow back /></button>
          <button type="button" aria-label="Next offer" disabled={active === count - 1} onClick={() => go(active + 1)}><Arrow /></button>
        </div>
      </div>
      <div
        className="offer-rail"
        ref={rail}
        tabIndex={0}
        aria-label="Offers, use the left and right arrow keys"
        onKeyDown={e => {
          if (e.target !== e.currentTarget || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
          e.preventDefault();
          go(active + (e.key === 'ArrowRight' ? 1 : -1));
        }}
      >
        {slides.map((s, i) => (
          <div key={i} className="offer-rail-slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${count}`} inert={ready && i !== active}>{s}</div>
        ))}
      </div>
      <div className="offer-rail-dots">
        {slides.map((_, i) => (
          <button key={i} type="button" className={i === active ? 'on' : ''} aria-label={`Show offer ${i + 1}`} aria-current={i === active} onClick={() => go(i)} />
        ))}
      </div>
    </div>
  );
}
