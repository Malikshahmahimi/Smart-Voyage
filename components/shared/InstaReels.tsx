'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { INSTAGRAM_FOLLOWERS, INSTAGRAM_HANDLE, INSTAGRAM_URL, reelPostUrl, reelPoster, reelVideo, type Reel } from '@/lib/social';
import { InstagramGlyph } from '@/components/shared/SocialProof';
import '@/styles/reels.css';

type Tone = 'business' | 'economy';
type Props = { reels: Reel[]; tone: Tone; children?: React.ReactNode };

/**
 * Our Instagram videos under the hero, played on the page itself (no Instagram frame).
 * Tap 1 plays with sound, tap 2 pauses, tap 3 opens the post on Instagram.
 * Only one video plays at a time; a video stops when it leaves the screen.
 */
export default function InstaReels({ reels, tone, children }: Props) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(-1);
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false, scrolls: false });

  // Start loading video details only when the section is about a screen away
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setNear(true); return; }
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { setNear(true); io.disconnect(); }
    }, { rootMargin: '700px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setEdges({ start: t.scrollLeft <= 4, end: t.scrollLeft >= max - 4, scrolls: max > 4 });
    const mid = t.scrollLeft + t.clientWidth / 2;
    let best = 0, dist = Infinity;
    (Array.from(t.children) as HTMLElement[]).forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (d < dist) { dist = d; best = i; }
    });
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

  const goTo = (i: number) => {
    const t = track.current;
    const card = t?.children[i] as HTMLElement | undefined;
    if (!t || !card) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    t.scrollTo({ left: card.offsetLeft - (t.clientWidth - card.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' });
  };

  const follow = (
    <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="sv-follow" aria-label={`Follow us on Instagram, ${INSTAGRAM_FOLLOWERS} followers`}>
      <span className="sv-follow-ig"><InstagramGlyph size={15} /></span>
      <span className="sv-follow-text">Follow us</span>
      <em>{INSTAGRAM_FOLLOWERS}</em>
    </a>
  );

  return (
    <section ref={section} className={`sv-reels sv-reels--${tone}`} id={`${tone}-videos`} aria-label="Videos from our Instagram">
      <div className="container sv-reels-head">
        <div className="sv-reels-titles">{children}</div>
        {follow}
      </div>

      <div className="sv-reels-viewport">
        <div className="sv-reels-track" ref={track}>
          {reels.map((r, i) => (
            <ReelCard key={r.code} reel={r} index={i} near={near} isPlaying={playing === i} onPlay={() => setPlaying(i)} onStop={() => setPlaying(p => (p === i ? -1 : p))} />
          ))}
        </div>

        {edges.scrolls && (
          <>
            <button type="button" className="sv-reels-arrow sv-reels-prev" onClick={() => goTo(Math.max(0, active - 1))} disabled={edges.start} aria-label="Previous video">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button type="button" className="sv-reels-arrow sv-reels-next" onClick={() => goTo(Math.min(reels.length - 1, active + 1))} disabled={edges.end} aria-label="Next video">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </>
        )}
      </div>

      {edges.scrolls && (
        <div className="sv-reels-dots" role="tablist" aria-label="Choose a video">
          {reels.map((r, i) => (
            <button key={r.code} type="button" role="tab" aria-selected={i === active} aria-label={`Video ${i + 1}`} className={i === active ? 'is-active' : ''} onClick={() => goTo(i)} />
          ))}
        </div>
      )}
    </section>
  );
}

type Mode = 'idle' | 'preview' | 'playing' | 'paused';

function ReelCard({ reel, index, near, isPlaying, onPlay, onStop }: { reel: Reel; index: number; near: boolean; isPlaying: boolean; onPlay: () => void; onStop: () => void }) {
  const card = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>('idle');
  const [taps, setTaps] = useState(0);
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false);
  const idle = useRef<number | undefined>(undefined);

  const stop = useCallback((next: Mode) => {
    const v = video.current;
    if (v && !v.paused) v.pause();
    setMode(next);
  }, []);

  // Another video started: this one stops
  useEffect(() => {
    if (!isPlaying && mode === 'playing') stop('paused');
  }, [isPlaying, mode, stop]);

  // Stop when the card leaves the screen or the tab is hidden
  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && video.current && !video.current.paused) {
        stop(mode === 'preview' ? 'idle' : 'paused');
        onStop();
      }
    }, { threshold: 0.2 });
    io.observe(el);
    const onHide = () => { if (document.hidden && video.current && !video.current.paused) { stop('paused'); onStop(); } };
    document.addEventListener('visibilitychange', onHide);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', onHide); };
  }, [mode, onStop, stop]);

  // Progress bar (written straight to the element, no re-render)
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const tick = () => { if (bar.current && v.duration) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`; };
    v.addEventListener('timeupdate', tick);
    return () => v.removeEventListener('timeupdate', tick);
  }, [near]);

  // After a pause, the "tap again" step expires after a while so the next tap plays again
  const armIdleReset = () => {
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(() => setTaps(0), 15000);
  };
  useEffect(() => () => window.clearTimeout(idle.current), []);

  const play = async (withSound: boolean) => {
    const v = video.current;
    if (!v) return;
    v.muted = !withSound;
    try {
      await v.play();
    } catch {
      // Sound blocked by the browser: play silently instead
      v.muted = true;
      setMuted(true);
      try { await v.play(); } catch { return; }
    }
  };

  const onTap = () => {
    if (mode === 'playing') {
      stop('paused');
      onStop();
      setTaps(2);
      armIdleReset();
      return;
    }
    if (mode === 'paused' && taps >= 2) {
      window.open(reelPostUrl(reel.code), '_blank', 'noopener,noreferrer');
      setTaps(0);
      window.clearTimeout(idle.current);
      return;
    }
    // idle, preview or paused: play with sound
    window.clearTimeout(idle.current);
    setTaps(1);
    setMode('playing');
    setMuted(false);
    onPlay();
    play(true);
  };

  const onEnter = () => {
    if (mode !== 'idle' || !near || !window.matchMedia('(hover: hover)').matches) return;
    setMode('preview');
    play(false);
  };
  const onLeave = () => { if (mode === 'preview') stop('idle'); };

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const showHint = mode === 'paused' && taps >= 2;
  const label = mode === 'playing' ? 'Pause video' : showHint ? 'Open this video on Instagram' : 'Play video';

  return (
    <div ref={card} className={`sv-reel is-${mode}${ready ? ' is-ready' : ''}`} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <img className="sv-reel-poster" src={reelPoster(reel.code)} alt="" loading={index < 2 ? 'eager' : 'lazy'} decoding="async" />
      <video
        ref={video}
        src={near ? reelVideo(reel.code) : undefined}
        poster={reelPoster(reel.code)}
        preload={near ? 'metadata' : 'none'}
        playsInline
        loop
        disablePictureInPicture
        disableRemotePlayback
        onPlaying={() => setReady(true)}
        aria-hidden="true"
        tabIndex={-1}
      />
      <span className="sv-reel-shade" aria-hidden="true" />

      <button type="button" className="sv-reel-hit" onClick={onTap} aria-label={`${label}: ${reel.caption}`} />

      <div className="sv-reel-top" aria-hidden="true">
        <span className="sv-glass sv-reel-user">
          <span className="sv-reel-avatar"><InstagramGlyph size={12} /></span>
          {INSTAGRAM_HANDLE}
        </span>
      </div>
      {(mode === 'playing' || mode === 'paused') && (
        <button type="button" className="sv-glass sv-reel-sound" onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>
          {muted ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="m22 9-6 6M16 9l6 6" /></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>
          )}
        </button>
      )}

      <div className="sv-reel-rail" aria-hidden="true">
        <span className="sv-glass sv-reel-action">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.7 10.6 19.4C5.4 14.7 2 11.6 2 7.8 2 4.7 4.4 2.3 7.5 2.3c1.7 0 3.4.8 4.5 2.1 1.1-1.3 2.8-2.1 4.5-2.1 3.1 0 5.5 2.4 5.5 5.5 0 3.8-3.4 6.9-8.6 11.6z" /></svg>
          <b>{reel.likes}</b>
        </span>
        <span className="sv-glass sv-reel-action">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true"><path d="M20.7 16.6A9 9 0 1 0 17 20.4L21.5 21.5z" /></svg>
        </span>
        <span className="sv-glass sv-reel-action">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true"><path d="M22 3 9.2 10.1M22 3l-6.8 18-4-9-9-4z" /></svg>
        </span>
      </div>

      <div className="sv-reel-bottom" aria-hidden="true">
        <p>{reel.caption}</p>
        <span className="sv-reel-progress"><i ref={bar} /></span>
      </div>

      <span className="sv-glass sv-reel-play" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
      </span>

      <span className={`sv-glass sv-reel-hint${showHint ? ' is-on' : ''}`} aria-hidden="true">
        Tap again to watch on Instagram
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
      </span>
    </div>
  );
}
