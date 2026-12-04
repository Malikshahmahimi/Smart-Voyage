// Gold plane that follows the cursor.

export function initFollowPlane() {
  // ===== FOLLOW PLANE — Business Class Gold =====
  (function initPremiumPlane() {
    const isMobile = () => window.innerWidth <= 768;

    // ── MOBILE: ambient drifting gold plane ──
    if (isMobile()) {
      const ambient = document.createElement('div');
      ambient.id = 'premium-ambient-plane';
      ambient.innerHTML = '✈';
      ambient.style.cssText = `
      display: block;
      position: fixed;
      pointer-events: none;
      z-index: 9500;
      font-size: 2.2rem;
      left: -80px;
      top: 70%;
      background: linear-gradient(135deg, #ffe8a3 0%, #c4956a 50%, #a57a52 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      filter: drop-shadow(0 0 14px rgba(196, 149, 106, 1));
      animation: premiumAmbientDrift 20s linear 3s infinite;
    `;
      document.body.appendChild(ambient);

      const style = document.createElement('style');
      style.textContent = `
      @keyframes premiumAmbientDrift {
        0%   { left: -80px;  top: 70%; opacity: 0.5;    transform: rotate(-8deg)  scale(1);    }
        8%   {               top: 70%; opacity: 0.5;                                             }
        35%  { left: 35vw;   top: 52%; opacity: 0.5; transform: rotate(-11deg) scale(1.1);  }
        65%  { left: 68vw;   top: 35%; opacity: 0.5;  transform: rotate(-8deg)  scale(1.05); }
        88%  {               top: 20%; opacity: 0.5;                                          }
        95%  { left: 108vw;  top: 20%; opacity: 0.5;    transform: rotate(-5deg)  scale(0.9);  }
        100% { left: 115vw;  top: 18%; opacity: 0.5;    transform: rotate(-4deg)  scale(0.9);  }
      }
    `;
      document.head.appendChild(style);
      return;
    }

    // Touch screens (tablets) have no cursor to follow
    if (window.matchMedia('(hover: none)').matches) return;

    // ── DESKTOP: cursor follow gold plane ──
    // Moved with transform (no layout work) and only animated while it is catching up with the cursor.
    const plane = document.createElement('div');
    plane.id = 'premium-follow-plane';
    plane.innerHTML = '✈';
    plane.style.cssText = `
    position: fixed;
    pointer-events: none;
    z-index: 9000;
    font-size: 1.9rem;
    left: 0;
    top: 0;
    transform: translate3d(50vw, 50vh, 0) translate(-50%, -50%);
    opacity: 0;
    transition: opacity 0.4s ease;
    background: linear-gradient(135deg, #ffe8a3 0%, #c4956a 50%, #a57a52 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    filter: drop-shadow(0 0 10px rgba(196, 149, 106, 0.95))
            drop-shadow(0 0 22px rgba(196, 149, 106, 0.5));
    will-change: transform;
  `;
    document.body.appendChild(plane);

    // Gold sparkle star styles only
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
    .premium-gold-sparkle {
      position: fixed;
      pointer-events: none;
      z-index: 8998;
      background: linear-gradient(135deg, #ffe8a3, #c4956a);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      filter: drop-shadow(0 0 5px rgba(196, 149, 106, 1));
      animation: premiumSparkle 0.9s ease-out forwards;
      transform: translate(-50%, -50%);
    }

    .premium-gold-sparkle.size-sm { font-size: 0.5rem; }
    .premium-gold-sparkle.size-md { font-size: 0.75rem; }
    .premium-gold-sparkle.size-lg { font-size: 1rem; }

    @keyframes premiumSparkle {
      0%   { opacity: 1;   transform: translate(-50%, -50%) scale(1.2) rotate(0deg);   }
      40%  { opacity: 0.8; transform: translate(-50%, -50%) scale(1.6) rotate(120deg); }
      100% { opacity: 0;   transform: translate(-50%, -50%) scale(0)   rotate(260deg); }
    }
  `;
    document.head.appendChild(sparkleStyle);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let planeX = window.innerWidth / 2;
    let planeY = window.innerHeight / 2;
    let lastX = planeX;
    let lastY = planeY;
    let isVisible = false;
    let hideTimer;
    let trailFrame = 0;

    let running = false;
    let angle = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!running) { running = true; requestAnimationFrame(animate); }
      clearTimeout(hideTimer);
      if (!isVisible) {
        plane.style.opacity = '1';
        isVisible = true;
      }
      hideTimer = setTimeout(() => {
        plane.style.opacity = '0';
        isVisible = false;
      }, 3000);
    }, { passive: true });

    const stars = ['✦', '✧', '★', '✵', '✴'];

    function spawnSparkle(x, y, size) {
      const sparkle = document.createElement('div');
      sparkle.className = `premium-gold-sparkle size-${size}`;
      sparkle.innerHTML = stars[Math.floor(Math.random() * stars.length)];
      const offsetX = (Math.random() - 0.5) * 22;
      const offsetY = (Math.random() - 0.5) * 22;
      sparkle.style.left = `${x + offsetX}px`;
      sparkle.style.top = `${y + offsetY}px`;
      document.body.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 900);
    }

    function animate() {
      const ease = 0.07;
      planeX += (mouseX - planeX) * ease;
      planeY += (mouseY - planeY) * ease;

      const dx = planeX - lastX;
      const dy = planeY - lastY;
      const speed = Math.sqrt(dx * dx + dy * dy);
      if (speed > 0.3) angle = Math.atan2(dy, dx) * (180 / Math.PI);

      plane.style.transform = `translate3d(${planeX}px, ${planeY}px, 0) translate(-50%, -50%) rotate(${angle}deg)`;

      trailFrame++;

      // Small stars — subtle
      if (isVisible && speed > 2.5 && trailFrame % 5 === 0) {
        spawnSparkle(planeX, planeY, 'sm');
      }

      // Medium stars — fast movement only
      if (isVisible && speed > 5 && trailFrame % 12 === 0) {
        spawnSparkle(planeX, planeY, 'md');
      }

      lastX = planeX;
      lastY = planeY;

      // Stop when the plane has caught up; the next mouse move starts it again
      if (Math.abs(mouseX - planeX) < 0.4 && Math.abs(mouseY - planeY) < 0.4) { running = false; return; }
      requestAnimationFrame(animate);
    }
  })();
}
