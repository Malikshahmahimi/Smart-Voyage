// FAQ accordion.

export function initFaq() {
  // ===== FAQ ACCORDION =====
  document.querySelectorAll('.p-faq-item').forEach(item => {
    item.querySelector('.p-faq-q')?.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.p-faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}
