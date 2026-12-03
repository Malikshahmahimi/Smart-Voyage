// Business / Economy switch with the page-transition overlay.

export function initGlassToggle() {

  // Link to the other site: fade through the page-transition overlay
  document.querySelectorAll('[data-class-link]').forEach(link => {
    link.addEventListener('click', e => {
      const overlay = document.getElementById('page-transition');
      if (!overlay) return;
      e.preventDefault();
      document.getElementById('class-toggle')?.classList.add('is-switching');
      overlay.classList.add('active');
      setTimeout(() => { window.location.href = link.href; }, 450);
    });
  });
  // Coming back with the browser's Back button: undo the fade and the switch animation
  window.addEventListener('pageshow', e => {
    if (!e.persisted) return;
    document.getElementById('class-toggle')?.classList.remove('is-switching');
    document.getElementById('page-transition')?.classList.remove('active');
  });
  // ===== GLASS TOGGLE LIQUID TRANSITION =====
  const toggleBtns = document.querySelectorAll('.glass-toggle-btn');
  const slider = document.querySelector('.glass-toggle-slider');
  const overlay = document.getElementById('page-transition');
  toggleBtns.forEach((btn, idx) => {
    btn.addEventListener('click', (e) => {
      if (btn.classList.contains('active')) { e.preventDefault(); return; }
      e.preventDefault();
      // Move slider
      if (slider) slider.style.transform = idx === 1 ? 'translateX(100%)' : 'translateX(0)';
      // Liquid glass transition
      if (overlay) {
        overlay.classList.add('active');
        setTimeout(() => { window.location.href = btn.href; }, 500);
      } else {
        window.location.href = btn.href;
      }
    });
  });
}
