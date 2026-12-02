// Applies content saved by the old admin page in this browser (localStorage). Replaced by Supabase later.

export function initAdminContent() {
  // ===== LOAD ADMIN DATA (if available) =====
  try {
    const stored = localStorage.getItem('sv_data');
    if (stored) {
      const data = JSON.parse(stored);
      if (data.premium) {
        // Update hero
        const h1 = document.querySelector('.p-hero h1');
        if (h1 && data.premium.hero?.headline) {
          const parts = data.premium.hero.headline.split('\n');
          h1.innerHTML = parts[0] + (parts[1] ? `<span class="highlight">${parts[1]}</span>` : '');
        }
        // Update destinations
        if (data.premium.destinations) {
          const cards = document.querySelectorAll('.p-deal-card');
          data.premium.destinations.forEach((dest, i) => {
            if (cards[i]) {
              const cityEl = cards[i].querySelector('.p-deal-city');
              const priceEl = cards[i].querySelector('.p-deal-price');
              if (cityEl && dest.name) cityEl.textContent = dest.name;
              if (priceEl && dest.from) priceEl.textContent = dest.from;
            }
          });
        }
        // Update benefits
        if (data.premium.benefits) {
          const benefitCards = document.querySelectorAll('.p-benefit-card');
          data.premium.benefits.forEach((b, i) => {
            if (benefitCards[i]) {
              const title = benefitCards[i].querySelector('h3');
              const desc = benefitCards[i].querySelector('p');
              if (title && b.title) title.textContent = b.title;
              if (desc && b.description) desc.textContent = b.description;
            }
          });
        }
      }
    }
  } catch (e) { /* silently fail */ }
}
