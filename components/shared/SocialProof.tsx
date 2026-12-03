import '@/styles/reels.css';
import { Stars } from '@/components/shared/Icons';
import { GOOGLE_RATING, GOOGLE_REVIEWS, GOOGLE_REVIEWS_URL, INSTAGRAM_FOLLOWERS, INSTAGRAM_URL } from '@/lib/social';

export function GoogleG({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

export function InstagramGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** "4.9 ★★★★★ 80 Google reviews · 830+ Instagram followers" — shown in both heroes. */
export default function SocialProof({ className = '' }: { className?: string }) {
  return (
    <div className={`sv-proof ${className}`}>
      <a className="sv-proof-item" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" aria-label={`Rated ${GOOGLE_RATING} out of 5 from ${GOOGLE_REVIEWS} Google reviews`}>
        <GoogleG />
        <b>{GOOGLE_RATING}</b>
        <Stars className="sv-proof-stars" />
        <span>{GOOGLE_REVIEWS}<span className="sv-long"> Google</span> reviews</span>
      </a>
      <a className="sv-proof-item" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label={`${INSTAGRAM_FOLLOWERS} followers on Instagram`}>
        <span className="sv-proof-ig"><InstagramGlyph size={15} /></span>
        <b>{INSTAGRAM_FOLLOWERS}</b>
        <span><span className="sv-long">Instagram </span>followers</span>
      </a>
    </div>
  );
}
