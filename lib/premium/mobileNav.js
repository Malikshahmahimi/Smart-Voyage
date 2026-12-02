// Slide-in mobile menu.

const els = () => ({
  hamburger: document.getElementById('p-hamburger'),
  mobileNav: document.getElementById('p-mobile-nav'),
  mobileNavBackdrop: document.getElementById('p-mobile-nav-backdrop'),
});

export function openMobileNav() {
  const { hamburger, mobileNav, mobileNavBackdrop } = els();
  mobileNav?.classList.add('open');
  mobileNavBackdrop?.classList.add('open');
  hamburger?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

export function closeMobileNav() {
  const { hamburger, mobileNav, mobileNavBackdrop } = els();
  mobileNav?.classList.remove('open');
  mobileNavBackdrop?.classList.remove('open');
  hamburger?.classList.remove('open');
  document.body.style.overflow = '';
}

export function initMobileNav() {
  const { hamburger, mobileNavBackdrop } = els();
  const mobileClose = document.getElementById('p-mobile-close');

  hamburger?.addEventListener('click', openMobileNav);
  mobileClose?.addEventListener('click', closeMobileNav);
  mobileNavBackdrop?.addEventListener('click', closeMobileNav);
  document.querySelectorAll('.p-mob-link').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });
}
