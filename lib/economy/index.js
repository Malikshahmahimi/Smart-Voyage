// Starts every interaction on the Economy page, in the same order as the old economy.html + script.js.
import flatpickr from 'flatpickr';
import { initParticles } from './particles';
import { initNavbar, initMobileMenu } from './navbar';
import { initScrollReveal, initCounters } from './scrollReveal';
import { initContactForm } from './contactForm';
import { initSmoothScroll, initActiveNav } from './navigation';
import { initCustomSelects } from './customSelects';
import { initEasterEgg } from './easterEgg';
import { initFollowPlane } from './followPlane';
import { initHajjOffer } from '@/lib/shared/hajjOffer';

let started = false;

function initGlassToggle() {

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
  document.querySelectorAll('.glass-toggle-btn').forEach((btn, idx) => {
    btn.addEventListener('click', (e) => {
      if (btn.classList.contains('active')) { e.preventDefault(); return; }
      e.preventDefault();
      const slider = document.querySelector('.glass-toggle-slider');
      if (slider) slider.style.transform = idx === 0 ? 'translateX(0)' : 'translateX(100%)';
      const overlay = document.getElementById('page-transition');
      if (overlay) { overlay.classList.add('active'); setTimeout(() => { window.location.href = btn.href; }, 500); }
      else { window.location.href = btn.href; }
    });
  });
}

export function initEconomyPage() {
  if (started) return;
  started = true;

  initGlassToggle();

  flatpickr('#form-date', {
    dateFormat: 'd-m-Y',
    minDate: 'today',
    disableMobile: true,
    allowInput: false,
  });

  // The old page ran the offer script while loading, before the rest
  initHajjOffer();

  initParticles();
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initFollowPlane();
  initEasterEgg();
  initCounters();
  initContactForm();
  initSmoothScroll();
  initActiveNav();
  initCustomSelects();

  // Set min date for the travel date input
  const dateInput = document.getElementById('form-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }
}
