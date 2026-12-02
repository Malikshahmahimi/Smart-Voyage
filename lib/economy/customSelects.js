// Custom dropdowns in the contact form.

/* ============================================
   CUSTOM SELECT DROPDOWNS
   ============================================ */
export function initCustomSelects() {
  const selects = document.querySelectorAll('.custom-select');

  selects.forEach(select => {
    const trigger = select.querySelector('.custom-select-trigger');
    const options = select.querySelectorAll('.custom-select-option');
    const hiddenInput = select.querySelector('input[type="hidden"]');
    const triggerText = trigger.querySelector('span');
    const optionsBox = select.querySelector('.custom-select-options');

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = select.classList.contains('open');

      // Close all others
      document.querySelectorAll('.custom-select.open').forEach(s => {
        s.classList.remove('open');
        s.querySelector('.custom-select-options').style.bottom = '';
        s.querySelector('.custom-select-options').style.top = '';
      });

      if (!isOpen) {
        select.classList.add('open');

        // Check if dropdown overflows viewport bottom
        const triggerRect = trigger.getBoundingClientRect();
        const spaceBelow = window.innerHeight - triggerRect.bottom;
        const spaceNeeded = optionsBox.scrollHeight + 10;

        if (spaceBelow < spaceNeeded) {
          // Open upward
          optionsBox.style.top = 'auto';
          optionsBox.style.bottom = 'calc(100% + 6px)';
        } else {
          // Open downward (default)
          optionsBox.style.bottom = 'auto';
          optionsBox.style.top = 'calc(100% + 6px)';
        }
      }
    });

    options.forEach(option => {
      option.addEventListener('click', (e) => {
        e.stopPropagation();
        options.forEach(o => o.classList.remove('selected'));
        option.classList.add('selected');
        triggerText.textContent = option.textContent;
        hiddenInput.value = option.getAttribute('data-value');
        select.classList.remove('open');
      });
    });
  });

  // Close on outside click or touch
  document.addEventListener('click', () => {
    document.querySelectorAll('.custom-select.open').forEach(s => {
      s.classList.remove('open');
    });
  });

  // Close on scroll (mobile UX)
  window.addEventListener('scroll', () => {
    document.querySelectorAll('.custom-select.open').forEach(s => {
      s.classList.remove('open');
    });
  }, { passive: true });
}
