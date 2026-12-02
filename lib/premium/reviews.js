// Review carousel (desktop pages, mobile marquee).

export function initReviews() {
  // ===== REVIEW CAROUSEL =====
  // ===== REVIEW CAROUSEL =====
  (function () {
    const reviews = [
      { date: "Yesterday", title: "Luxury sedan was a great touch", text: "The complimentary sedan pickup to the airport was the cherry on top. Already booked my second trip through Smart Voyage — won't go anywhere else..." },
      { date: "Yesterday", title: "Best business class deal ever", text: "We saved over 30% on Emirates business class for our entire corporate team. The concierge handled every detail perfectly. Highly recommended..." },
      { date: "Yesterday", title: "Responsive and professional", text: "Got back to me within minutes on WhatsApp. Booked Singapore Airlines business class at a price I've never seen publicly listed. Outstanding service..." },
      { date: "2 days ago", title: "Clear communication", text: "Clear communication. Followed through on initial promises to the letter. I got a great deal on a flight that hasn't been matched anywhere else online..." },
      { date: "2 days ago", title: "Glenn Brown was amazing", text: "Glenn Brown was amazing. Helped get my parents to their meeting in Berlin. Wouldn't have been able to get them there without Smart Voyage..." },
      { date: "3 days ago", title: "I had a great experience with Smart Voyage", text: "I had a great experience with Smart Voyage while going through the process of finding a decent flight at an okay price. They delivered beyond expectations..." },
      { date: "3 days ago", title: "First class upgrade surprise", text: "Booked business class and received a complimentary upgrade to first class. The Smart Voyage team went above and beyond for my anniversary trip..." },
      { date: "4 days ago", title: "Corporate travel sorted perfectly", text: "Our company uses Smart Voyage for all executive travel. Consistent savings of 20–35% across all bookings. The relationship manager is fantastic..." },
      { date: "4 days ago", title: "Mumbai to London seamless", text: "Booked a Mumbai to London business class ticket at nearly 40% off the airline listed price. Everything from booking to boarding was perfect..." },
      { date: "5 days ago", title: "Lufthansa deal was unreal", text: "Got Lufthansa business class to Frankfurt at a price that seemed too good to be true. It was real. Arrived refreshed and ready for my conference..." },
      { date: "5 days ago", title: "24/7 support actually works", text: "Called at 11pm for an urgent rebooking. Agent sorted everything in under 20 minutes. This is what true premium service looks like..." },
      { date: "6 days ago", title: "Repeat customer for a reason", text: "This is my fifth booking with Smart Voyage. Every time the pricing is sharp, the service is warm, and the sedan is always on time..." },
      { date: "1 week ago", title: "Qatar Airways deal perfection", text: "Flew Qatar Airways business class to Doha for a price I'd normally pay for economy. The Qsuite experience was phenomenal. Thank you Smart Voyage..." },
      { date: "1 week ago", title: "Singapore Airlines Suites experience", text: "Booked Singapore Airlines Suites class. The Smart Voyage team negotiated something truly special. One of the best travel experiences of my life..." },
      { date: "1 week ago", title: "Highly professional team", text: "From the first WhatsApp message to boarding, everything was handled with precision. Knowledgeable, fast, and genuinely cares about clients..." },
      { date: "1 week ago", title: "Stress-free luxury booking", text: "Never knew booking business class could be this easy. Smart Voyage handles everything — flights, lounge access info, and arrival transfer details..." },
      { date: "2 weeks ago", title: "Emirates deal was outstanding", text: "Flew Emirates business class to Dubai at 35% below retail. The onboard bar and flat bed were incredible. Smart Voyage made it happen within hours..." },
      { date: "2 weeks ago", title: "Would recommend to everyone", text: "Recommended Smart Voyage to my entire network. Three colleagues have since booked through them. All had the exact same great experience..." }
    ];

    const grid = document.getElementById('rev-grid');
    const btnNext = document.getElementById('rev-next');
    const btnPrev = document.getElementById('rev-prev');
    if (!grid) return;

    const PER_PAGE = 3;
    let page = 0;
    const totalPages = Math.ceil(reviews.length / PER_PAGE);
    const mq480 = window.matchMedia('(max-width: 768px)');

    function makeCard(r) {
      return `
      <div class="p-rev-card">
        <div class="p-rev-date">${r.date}</div>
        <div class="p-rev-stars">
          <span class="p-rev-star">★</span>
          <span class="p-rev-star">★</span>
          <span class="p-rev-star">★</span>
          <span class="p-rev-star">★</span>
          <span class="p-rev-star">★</span>
        </div>
        <div class="p-rev-title">${r.title}</div>
        <p class="p-rev-text">${r.text}</p>
      </div>`;
    }

    function renderDesktop(p) {
      const slice = reviews.slice(p * PER_PAGE, p * PER_PAGE + PER_PAGE);
      grid.classList.remove('reviews-marquee');
      grid.style.animation = '';
      grid.style.transform = '';
      grid.innerHTML = slice.map(makeCard).join('');
      grid.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      grid.style.opacity = '1';
    }

    function renderMobile() {
      grid.classList.add('reviews-marquee');
      // Duplicate reviews for seamless infinite scroll loop
      const allCards = reviews.map(makeCard).join('');
      grid.innerHTML = allCards + allCards;
    }

    function render() {
      if (mq480.matches) {
        renderMobile();
      } else {
        renderDesktop(page);
      }
    }

    render();

    btnNext?.addEventListener('click', () => {
      if (mq480.matches) return;
      page = (page + 1) % totalPages;
      renderDesktop(page);
    });

    btnPrev?.addEventListener('click', () => {
      if (mq480.matches) return;
      page = (page - 1 + totalPages) % totalPages;
      renderDesktop(page);
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(render, 120);
    });

    // ── DESKTOP SLIDE ANIMATION (runs after reviews are rendered) ──
    let slidePage = 0;
    let animating = false;

    function showPage(newPage, direction) {
      if (animating || mq480.matches) return;
      animating = true;

      const currentCards = [...grid.querySelectorAll('.p-rev-card')];

      currentCards.forEach(c => c.classList.add('rev-fade-out'));

      const t1 = setTimeout(() => {
        slidePage = newPage;
        renderDesktop(slidePage);

        const nextCards = [...grid.querySelectorAll('.p-rev-card')];
        nextCards.forEach(c => c.classList.add('rev-fade-in'));

        const t2 = setTimeout(() => {
          nextCards.forEach(c => {
            c.classList.remove('rev-fade-in');
          });
          animating = false;
        }, 650);

      }, 260);
    }
    // Override the plain prev/next listeners with animated ones
    btnNext?.addEventListener('click', () => {
      if (mq480.matches) return;
      animating = false;
      showPage((slidePage + 1) % totalPages, 'next');
    });

    btnPrev?.addEventListener('click', () => {
      if (mq480.matches) return;
      animating = false;
      showPage((slidePage - 1 + totalPages) % totalPages, 'prev');
    });

  })();
}
