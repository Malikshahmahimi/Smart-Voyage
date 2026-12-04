// Hero background video (24 MB). To keep the page fast:
//  - phones, "save data" and reduced-motion visitors keep the still first frame (poster), no download
//  - on computers the video starts loading only after the page has finished loading
// It is served by /reels/<file> so Safari can stream it in pieces. Paused while the tab is hidden.

export function initHeroVideo() {
  var video = document.getElementById('hero-video');
  var fallback = document.querySelector('.p-hero-fallback');
  if (!video) return;

  var src = video.getAttribute('data-src');
  var conn = navigator.connection || {};
  var wantsVideo =
    src &&
    window.matchMedia('(min-width: 769px)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    !conn.saveData &&
    !/(^|-)2g$/.test(conn.effectiveType || '');
  if (!wantsVideo) return;

  // React does not write the `muted` attribute into server HTML; browsers only autoplay muted video
  video.muted = true;

  var start = function () {
    video.preload = 'auto';
    video.src = src;
    video.addEventListener('playing', function () { if (fallback) fallback.style.opacity = '0'; }, { once: true });
    video.addEventListener('error', function () { video.removeAttribute('src'); if (fallback) fallback.style.opacity = '1'; });
    video.play().catch(function () {});
  };
  var later = function () {
    if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 2500 });
    else setTimeout(start, 600);
  };
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later, { once: true });

  // Pause while the tab is hidden (saves battery)
  document.addEventListener('visibilitychange', function () {
    if (!video.src) return;
    if (document.hidden) video.pause();
    else video.play().catch(function () {});
  });
}
