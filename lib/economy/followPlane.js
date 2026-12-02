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

  // --- DESKTOP: cursor follow plane ---
  const plane = document.createElement('div');
  plane.id = 'follow-plane';
  plane.innerHTML = '✈';
  document.body.appendChild(plane);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let planeX = window.innerWidth / 2;
  let planeY = window.innerHeight / 2;
  let lastX = planeX;
  let lastY = planeY;
  let isVisible = false;
  let hideTimer;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    showPlane();
  });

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

  function animate() {
    const ease = 0.07;
    planeX += (mouseX - planeX) * ease;
    planeY += (mouseY - planeY) * ease;

    const dx = planeX - lastX;
    const dy = planeY - lastY;
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    const speed = Math.sqrt(dx * dx + dy * dy);

    if (speed > 0.3) {
      plane.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
    }

    plane.style.left = `${planeX}px`;
    plane.style.top = `${planeY}px`;
    lastX = planeX;
    lastY = planeY;

    requestAnimationFrame(animate);
  }

  animate();

  let trailTimer = 0;
  function spawnTrail() {
    trailTimer++;
    const speed = Math.sqrt(
      Math.pow(planeX - lastX, 2) + Math.pow(planeY - lastY, 2)
    );
    if (isVisible && speed > 1.5 && trailTimer % 3 === 0) {
      const puff = document.createElement('div');
      puff.className = 'follow-puff';
      puff.style.left = `${planeX}px`;
      puff.style.top = `${planeY}px`;
      document.body.appendChild(puff);
      setTimeout(() => puff.remove(), 1000);
    }
    requestAnimationFrame(spawnTrail);
  }

  spawnTrail();
}
