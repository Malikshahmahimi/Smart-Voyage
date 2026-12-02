// Navbar scroll effect and mobile menu.

/* ============================================
   NAVBAR
   ============================================ */
export function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('class-toggle'); // add this
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
      if (toggle) toggle.classList.add('scrolled'); // add this
    } else {
      navbar.classList.remove('scrolled');
      if (toggle) toggle.classList.remove('scrolled'); // add this
    }

    lastScroll = currentScroll;
  }, { passive: true });
}


/* ============================================
   MOBILE MENU
   ============================================ */
export function initMobileMenu() {
  const hamburger = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const closeBtn = document.getElementById('mobile-close-btn');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  });

  closeBtn.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}
