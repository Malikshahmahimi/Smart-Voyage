// Departure / return calendars (flatpickr).
import flatpickr from 'flatpickr';

export function initDatePickers() {
  // ===== FLATPICKR CUSTOM CALENDAR =====
  if (typeof flatpickr !== 'undefined') {
    const fpConfig = {
      dateFormat: 'd M Y',
      minDate: 'today',
      disableMobile: true,   // keeps custom UI on mobile too
      animate: true,
    };

    // Desktop
    flatpickr('#pf-depart', {
      ...fpConfig,
      onChange: (s, d) => {
        const retPicker = document.querySelector('#pf-return')?._flatpickr;
        if (retPicker) retPicker.set('minDate', d);
      }
    });
    flatpickr('#pf-return', fpConfig);

    // Mobile
    flatpickr('#pmb-depart', {
      ...fpConfig,
      onChange: (s, d) => {
        const retPicker = document.querySelector('#pmb-return')?._flatpickr;
        if (retPicker) retPicker.set('minDate', d);
      }
    });
    flatpickr('#pmb-return', fpConfig);
  }
}
