// Easter egg animation.

/* ============================================
   EASTER EGG — Click Logo
   ============================================ */
export function initEasterEgg() {
  const logo = document.getElementById('nav-logo');
  const easter = document.getElementById('easter-egg');
  const overlay = document.getElementById('ee-overlay');
  const plane = document.getElementById('ee-plane');
  const message = document.getElementById('ee-message');
  let clickCount = 0;
  let clickTimer;
  let isActive = false;

  if (!logo) return;

  logo.addEventListener('click', (e) => {
    e.preventDefault();
    if (!isActive) {
      isActive = true;
      triggerEasterEgg();
    }
  });

  function triggerEasterEgg() {
    easter.style.display = 'block';

    // Step 1 — dim overlay smoothly
    setTimeout(() => overlay.classList.add('active'), 50);

    // Step 2 — fly plane smoothly
    setTimeout(() => {
      plane.classList.add('fly');
      spawnStars();
    }, 200);

    // Step 3 — show message after plane passes
    setTimeout(() => {
      message.classList.add('show');
    }, 1800);

    // Step 4 — dismiss on click
    overlay.addEventListener('click', dismissEasterEgg);
    message.addEventListener('click', dismissEasterEgg);
  }
  function dismissEasterEgg() {
    message.classList.remove('show');
    overlay.classList.remove('active');

    // Fly plane out
    plane.classList.remove('fly');
    plane.classList.add('fly-out');

    setTimeout(() => {
      easter.style.display = 'none';
      plane.classList.remove('fly-out');
      isActive = false;

      // Clear stars
      const trail = document.getElementById('ee-trail');
      trail.innerHTML = '';
    }, 1000);
  }

  function spawnStars() {
    const trail = document.getElementById('ee-trail');
    const goldColors = ['#c9a84c', '#e8d48b', '#fff8e1', '#f0ebe1'];

    // Spawn gold stars
    for (let i = 0; i < 25; i++) {
      setTimeout(() => {
        const star = document.createElement('div');
        star.style.cssText = `
        position: fixed;
        width: ${Math.random() * 5 + 2}px;
        height: ${Math.random() * 5 + 2}px;
        background: ${goldColors[Math.floor(Math.random() * goldColors.length)]};
        border-radius: 50%;
        left: ${Math.random() * 100}vw;
        top: ${Math.random() * 60 + 10}vh;
        pointer-events: none;
        z-index: 9997;
        animation: ee-star-fall ${Math.random() * 1.5 + 0.8}s ease-out forwards;
        box-shadow: 0 0 6px rgba(201, 168, 76, 0.8);
      `;
        trail.appendChild(star);
      }, i * 80);
    }

    // Spawn clouds from plane tail
    const planeEl = document.getElementById('ee-plane');
    let cloudCount = 0;
    const cloudInterval = setInterval(() => {
      if (cloudCount > 18) {
        clearInterval(cloudInterval);
        return;
      }

      const rect = planeEl.getBoundingClientRect();
      const cloud = document.createElement('div');

      const size = Math.random() * 28 + 16;
      const offsetY = (Math.random() - 0.5) * 14;

      cloud.style.cssText = `
      position: fixed;
      left: ${rect.left + 10}px;
      top: ${rect.top + rect.height / 2 + offsetY}px;
      width: ${size}px;
      height: ${size * 0.6}px;
      background: rgba(255, 255, 255, 0.18);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9996;
      filter: blur(6px);
      animation: ee-cloud-fade ${Math.random() * 0.8 + 1.2}s ease-out forwards;
      transform: scale(0.3);
    `;
      trail.appendChild(cloud);
      cloudCount++;
    }, 140);
  }
}
