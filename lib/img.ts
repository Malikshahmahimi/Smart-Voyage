// Serves every photo at the size it is shown, in a light format.
//  - Our own photos (public/images/<name>.png, ~850 KB each) have WebP copies in public/images/opt:
//    <name>-720.webp for cards (~40–75 KB) and <name>-full.webp for page headers (~75–140 KB).
//  - Unsplash / Pexels photos are asked for at the right width in WebP/compressed form.
//  - Anything else (uploads, other sites) is used as it is.

const LOCAL = new Set(['usa', 'premium-hero-bg', 'dubai', 'jaipur', 'srinagar', 'kerala', 'london', 'delhi', 'singapore', 'muscat', 'hero-bg']);

function sized(url: string, width: number, variant: '720' | 'full'): string {
  if (!url) return url;
  const local = /^\/images\/([a-z0-9_-]+)\.png$/i.exec(url);
  if (local && LOCAL.has(local[1])) return `/images/opt/${local[1]}-${variant}.webp`;
  try {
    const u = new URL(url);
    if (u.hostname === 'images.unsplash.com') {
      u.searchParams.set('w', String(width));
      u.searchParams.set('q', '75');
      u.searchParams.set('auto', 'format');
      u.searchParams.set('fit', 'crop');
      return u.toString();
    }
    if (u.hostname === 'images.pexels.com') {
      // "dl" links point at the full-size original (often 1.5 MB+)
      return `${u.origin}${u.pathname}?auto=compress&cs=tinysrgb&w=${width}`;
    }
  } catch {
    // relative or unusual URL: leave it
  }
  return url;
}

/** For cards and thumbnails (shown up to ~380 px wide). */
export const cardImage = (url: string) => sized(url, 720, '720');

/** For full-width page headers. */
export const heroImage = (url: string) => sized(url, 1600, 'full');
