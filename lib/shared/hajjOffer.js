// Hajj / monthly offer section: hide-show switch (visible with ?admin=true) and scroll reveal.
// The switch only remembers its state in this browser. The Supabase offer manager replaces it.

export function initHajjOffer() {
  var offer = document.getElementById('hajj-offer');
  var toggle = document.getElementById('hajj-admin-toggle');
  var toggleText = document.getElementById('hajj-toggle-text');
  if (!offer || !toggle) return;

  var isAdmin = window.location.search.indexOf('admin=true') !== -1;
  var isHidden = localStorage.getItem('hajj-offer-hidden') === 'true';

  function applyState() {
    if (isHidden) {
      offer.classList.add('hajj-hidden');
      if (toggleText) toggleText.textContent = 'OFFER HIDDEN';
    } else {
      offer.classList.remove('hajj-hidden');
      if (toggleText) toggleText.textContent = 'OFFER LIVE';
    }
  }

  applyState();

  if (isAdmin) {
    toggle.classList.add('visible');
    toggle.addEventListener('click', function () {
      isHidden = !isHidden;
      localStorage.setItem('hajj-offer-hidden', isHidden ? 'true' : 'false');
      applyState();
    });
  }

  // Scroll reveal for hajj-reveal elements
  var reveals = document.querySelectorAll('.hajj-reveal');
  if (!reveals.length) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('hajj-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  reveals.forEach(function (el) { observer.observe(el); });
}
