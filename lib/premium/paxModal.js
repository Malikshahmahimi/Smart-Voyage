// Desktop passengers + cabin class picker.

export function initPaxModal() {
  // ===== PASSENGER + CLASS MODAL =====
  (function initPaxModal() {
    const trigger = document.getElementById('pf-class-select');
    const modal = document.getElementById('pax-modal');
    const backdrop = document.getElementById('pax-backdrop');
    const closeBtn = document.getElementById('pax-close');
    const applyBtn = document.getElementById('pax-apply');
    const errorEl = document.getElementById('pax-error');

    if (!trigger || !modal) return;

    const counts = { adults: 1, children: 0, infants: 0 };
    const limits = { adults: { min: 1, max: 9 }, children: { min: 0, max: 8 }, infants: { min: 0, max: 1 } };
    let selectedClass = 'Business';

    function updateLabel() {
      const total = counts.adults + counts.children + counts.infants;
      const label = document.getElementById('pf-class-label');
      if (label) label.textContent = `${selectedClass} · ${total} Traveler${total > 1 ? 's' : ''}`;
      document.getElementById('pf-class').value = selectedClass;
      document.getElementById('pf-travelers-count').value = total;
    }

    function renderCounts() {
      ['adults', 'children', 'infants'].forEach(type => {
        const numEl = document.getElementById(`count-${type}`);
        if (numEl) numEl.textContent = counts[type];

        const btns = modal.querySelectorAll(`.pax-btn[data-type="${type}"]`);
        btns.forEach(btn => {
          const dir = btn.dataset.dir;
          if (dir === '-') btn.disabled = counts[type] <= limits[type].min;
          if (dir === '+') btn.disabled = counts[type] >= limits[type].max;
        });
      });
    }

    function openModal() {
      backdrop.classList.add('open');
      modal.classList.add('open');
      errorEl.textContent = '';
    }

    function closeModal() {
      backdrop.classList.remove('open');
      modal.classList.remove('open');
    }

    trigger.querySelector('.pf-select-trigger').addEventListener('click', openModal);
    backdrop.addEventListener('click', closeModal);
    closeBtn.addEventListener('click', closeModal);

    // Counter buttons
    modal.querySelectorAll('.pax-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.type;
        const dir = btn.dataset.dir;
        errorEl.textContent = '';

        if (dir === '+') {
          if (counts[type] >= limits[type].max) {
            const maxMsgs = {
              adults: 'Maximum 9 adults allowed',
              children: 'Maximum 8 children allowed',
              infants: 'Maximum 1 infant allowed'
            };
            errorEl.textContent = maxMsgs[type];
            return;
          }
          // Total cap of 9
          const total = counts.adults + counts.children + counts.infants;
          if (total >= 9) {
            errorEl.textContent = 'Maximum 9 passengers total';
            return;
          }
          counts[type]++;
        } else {
          if (counts[type] <= limits[type].min) return;
          counts[type]--;
        }
        renderCounts();
      });
    });

    // Class selection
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

    applyBtn.addEventListener('click', () => {
      updateLabel();
      closeModal();
    });

    renderCounts();
    updateLabel();
  })();
}
