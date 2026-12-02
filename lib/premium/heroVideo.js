// Hero background video: smooth playback, fallback image while loading or on error,
// pause while the tab is hidden.

export function initHeroVideo() {
  var video = document.getElementById('hero-video');
  var fallback = document.querySelector('.p-hero-fallback');
  if (!video) return;

  // React does not write the `muted` attribute into server HTML; browsers only autoplay muted video
  video.muted = true;

  // Force hardware acceleration
  video.style.willChange = 'transform';
  video.style.transform = 'translateZ(0)';
  video.style.backfaceVisibility = 'hidden';

  video.playbackRate = 1.0;

  // Handle canplay — start playing and hide fallback
  var onCanPlay = function () {
    if (fallback) fallback.style.opacity = '0';
    video.play().catch(function () {});
  };
  if (video.readyState >= 3) onCanPlay();
  else video.addEventListener('canplay', onCanPlay, { once: true });

  // Handle errors — show fallback image
  video.addEventListener('error', function () {
    video.style.display = 'none';
    if (fallback) fallback.style.opacity = '1';
  });

  // Handle stall/waiting — prevent frozen frames
  video.addEventListener('waiting', function () {
    if (fallback) fallback.style.opacity = '1';
  });
  video.addEventListener('playing', function () {
    if (fallback) fallback.style.opacity = '0';
  });

  // Pause video when tab is not visible (saves CPU/GPU)
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      video.pause();
    } else {
      video.play().catch(function () {});
    }
  });

  // If video hasn't loaded in 5s, show fallback
  setTimeout(function () {
    if (video.readyState < 2) {
      if (fallback) fallback.style.opacity = '1';
    }
  }, 5000);
}
