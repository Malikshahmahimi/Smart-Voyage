// Mobile booking card: trip select and passenger modal.

export function initMobileBooking() {
  // ===== MOBILE BOOKING SECTION INITIALIZATION =====
  // Trip Type Select
  const mbTripSelect = document.getElementById('pmb-trip-select');
  if (mbTripSelect) {
    const trigger = mbTripSelect.querySelector('.pf-select-trigger');
    const options = mbTripSelect.querySelectorAll('.pf-select-option');
    const label = document.getElementById('pmb-trip-label');
    const hidden = document.getElementById('pmb-trip-type');

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      mbTripSelect.classList.toggle('open');
      document.getElementById('pmb-class-select')?.classList.remove('open');
    });

    options.forEach(opt => {
      opt.addEventListener('click', () => {
        options.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        label.textContent = opt.dataset.value;
        hidden.value = opt.dataset.value;
        mbTripSelect.classList.remove('open');
      });
    });

    document.addEventListener('click', () => mbTripSelect.classList.remove('open'));
  }

  // Passenger + Class Modal for Mobile
  (function initMbPaxModal() {
    const trigger = document.getElementById('pmb-class-select');
    const modal = document.getElementById('pmb-pax-modal');
    const backdrop = document.getElementById('pmb-pax-backdrop');
    const closeBtn = document.getElementById('pmb-pax-close');
    const applyBtn = document.getElementById('pmb-pax-apply');
    const errorEl = document.getElementById('pmb-pax-error');
    if (!trigger || !modal) return;

    const counts = { adults: 1, children: 0, infants: 0 };
    const limits = { adults: { min: 1, max: 9 }, children: { min: 0, max: 8 }, infants: { min: 0, max: 1 } };
    let selectedClass = 'Business';

    function updateLabel() {
      const total = counts.adults + counts.children + counts.infants;
      const label = document.getElementById('pmb-class-label');
      if (label) label.textContent = `${selectedClass} · ${total} Traveler${total > 1 ? 's' : ''}`;
      document.getElementById('pmb-class').value = selectedClass;
      document.getElementById('pmb-travelers-count').value = total;
    }

    function renderCounts() {
      ['adults', 'children', 'infants'].forEach(type => {
        const numEl = document.getElementById(`pmb-count-${type}`);
        if (numEl) numEl.textContent = counts[type];
        modal.querySelectorAll(`.pax-btn[data-type="${type}"]`).forEach(btn => {
          if (btn.dataset.dir === '-') btn.disabled = counts[type] <= limits[type].min;
          if (btn.dataset.dir === '+') btn.disabled = counts[type] >= limits[type].max;
        });
      });
    }

    trigger.querySelector('.pf-select-trigger').addEventListener('click', () => {
      backdrop.classList.add('open');
      modal.classList.add('open');
      errorEl.textContent = '';
    });

    backdrop.addEventListener('click', () => { backdrop.classList.remove('open'); modal.classList.remove('open'); });
    closeBtn.addEventListener('click', () => { backdrop.classList.remove('open'); modal.classList.remove('open'); });

    modal.querySelectorAll('.pax-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.type;
        const dir = btn.dataset.dir;
        errorEl.textContent = '';
        if (dir === '+') {
          if (counts[type] >= limits[type].max) { errorEl.textContent = `Maximum reached`; return; }
          if (counts.adults + counts.children + counts.infants >= 9) { errorEl.textContent = 'Maximum 9 passengers total'; return; }
          counts[type]++;
        } else {
          if (counts[type] <= limits[type].min) return;
          counts[type]--;
        }
        renderCounts();
      });
    });

    modal.querySelectorAll('.pax-class-option').forEach(opt => {
      opt.addEventListener('click', () => {
        modal.querySelectorAll('.pax-class-option').forEach(o => {
          o.classList.remove('active');
          const chk = o.querySelector('.pax-check');
          if (chk) chk.remove();
        });
        opt.classList.add('active');
        selectedClass = opt.dataset.class;
        if (!opt.querySelector('.pax-check')) {
          const chk = document.createElement('span');
          chk.className = 'pax-check';
          chk.innerHTML = '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
          opt.appendChild(chk);
        }
      });
    });

    applyBtn.addEventListener('click', () => { updateLabel(); backdrop.classList.remove('open'); modal.classList.remove('open'); });
    renderCounts();
    updateLabel();
  })();
}
