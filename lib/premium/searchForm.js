// Hero search form: tabs, swap cities, trip-type select.

export function initSearchForm() {
  // ===== FORM TABS =====
  document.querySelectorAll('.p-form-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.p-form-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // ===== SWAP CITIES =====
  const swapBtn = document.getElementById('swap-cities');
  if (swapBtn) {
    swapBtn.addEventListener('click', () => {
      const fromEl = document.getElementById('pf-from');
      const toEl = document.getElementById('pf-to');
      if (fromEl && toEl) {
        const tmp = fromEl.value;
        fromEl.value = toEl.value;
        toEl.value = tmp;
      }
    });
  }

  const mbSwapBtn = document.getElementById('pmb-swap-cities');
  if (mbSwapBtn) {
    mbSwapBtn.addEventListener('click', () => {
      const fromEl = document.getElementById('pmb-from');
      const toEl = document.getElementById('pmb-to');
      if (fromEl && toEl) {
        const tmp = fromEl.value;
        fromEl.value = toEl.value;
        toEl.value = tmp;
      }
    });
  }

  // ===== TRIP TYPE CUSTOM SELECT =====
  const tripSelect = document.getElementById('pf-trip-select');
  if (tripSelect) {
    const trigger = tripSelect.querySelector('.pf-select-trigger');
    const options = tripSelect.querySelectorAll('.pf-select-option');
    const label = document.getElementById('pf-trip-label');
    const hidden = document.getElementById('pf-trip-type');

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      tripSelect.classList.toggle('open');
      document.getElementById('pf-class-select')?.classList.remove('open');
    });

    options.forEach(opt => {
      opt.addEventListener('click', () => {
        options.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        label.textContent = opt.dataset.value;
        hidden.value = opt.dataset.value;
        tripSelect.classList.remove('open');
      });
    });

    document.addEventListener('click', () => tripSelect.classList.remove('open'));
  }
}
