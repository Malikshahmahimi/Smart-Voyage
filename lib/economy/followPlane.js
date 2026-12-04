// Plane that follows the cursor.

/* ============================================
   FOLLOW PLANE — Tracks cursor / touch
   ============================================ */
export function initFollowPlane() {
  const isMobile = () => window.innerWidth <= 768;

  // --- MOBILE: ambient drifting plane ---
  if (isMobile()) {
    const ambient = document.createElement('div');
    ambient.id = 'ambient-plane';
    ambient.innerHTML = '✈';
    document.body.appendChild(ambient);
    return;
  }

  // Touch screens (tablets) have no cursor to follow
  if (window.matchMedia('(hover: none)').matches) return;

  // --- DESKTOP: cursor follow plane ---
  // Moved with transform (no layout work) and only animated while it is catching up with the cursor.
  const plane = document.createElement('div');
  plane.id = 'follow-plane';
  plane.innerHTML = '✈';
  plane.style.left = '0px';
  plane.style.top = '0px';
  plane.style.willChange = 'transform';
  document.body.appendChild(plane);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let planeX = window.innerWidth / 2;
  let planeY = window.innerHeight / 2;
  let lastX = planeX;
  let lastY = planeY;
  let isVisible = false;
  let hideTimer;

  let running = false;
  let angle = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    showPlane();
    if (!running) { running = true; requestAnimationFrame(animate); }
  }, { passive: true });

  function showPlane() {
    clearTimeout(hideTimer);
    if (!isVisible) {
      plane.classList.add('visible');
      isVisible = true;
    }
    hideTimer = setTimeout(() => {
      plane.classList.remove('visible');
      isVisible = false;
    }, 3000);
  }

  let trailTimer = 0;
  function animate() {
    const ease = 0.07;
    planeX += (mouseX - planeX) * ease;
    planeY += (mouseY - planeY) * ease;

    const dx = planeX - lastX;
    const dy = planeY - lastY;
    const speed = Math.sqrt(dx * dx + dy * dy);
    if (speed > 0.3) angle = Math.atan2(dy, dx) * (180 / Math.PI);

    plane.style.transform = `translate3d(${planeX}px, ${planeY}px, 0) translate(-50%, -50%) rotate(${angle}deg)`;

    // Puff trail
    trailTimer++;
    if (isVisible && speed > 1.5 && trailTimer % 3 === 0) {
      const puff = document.createElement('div');
      puff.className = 'follow-puff';
      puff.style.left = `${planeX}px`;
      puff.style.top = `${planeY}px`;
      document.body.appendChild(puff);
      setTimeout(() => puff.remove(), 1000);
    }

    lastX = planeX;
    lastY = planeY;

    // Stop when the plane has caught up; the next mouse move starts it again
    if (Math.abs(mouseX - planeX) < 0.4 && Math.abs(mouseY - planeY) < 0.4) { running = false; return; }
    requestAnimationFrame(animate);
  }
}
