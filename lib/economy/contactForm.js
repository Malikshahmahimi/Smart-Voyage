// Contact form (opens WhatsApp) with shake feedback.

/* ============================================
   CONTACT FORM
   ============================================ */
export function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const formSuccess = document.getElementById('form-success');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Validate required fields
    if (!data.name || !data.phone || !data.from || !data.to || !data.date) {
      shakeButton(submitBtn);
      return;
    }

    // Show loading state
    const btnText = submitBtn.querySelector('.btn-text');
    btnText.textContent = 'Sending...';
    submitBtn.disabled = true;

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      const whatsappMsg = encodeURIComponent(
        `Hi Smart Voyage! 🛫\n\n` +
        `I'd like to book a flight:\n` +
        `Name: ${data.name}\n` +
        `Phone: ${data.phone}\n` +
        `From: ${data.from}\n` +
        `To: ${data.to}\n` +
        `Date: ${data.date}\n` +
        `Trip Type: ${data.tripType || 'One Way'}\n` +
        `Passengers: ${data.passengers || '1'}\n` +
        `Class: ${data.travelClass || 'Economy'}\n` +
        (data.notes ? `Notes: ${data.notes}\n` : '') +
        `\nPlease share the best available fare. Thank you!`
      );

      // Open WhatsApp silently in background
      window.open(`https://wa.me/917738836277?text=${whatsappMsg}`, '_blank');

      // Show success screen as normal
      form.style.display = 'none';
      formSuccess.classList.add('show');

      btnText.textContent = 'Send Enquiry';
      submitBtn.disabled = false;
    }, 1500);
  });
}

function shakeButton(btn) {
  btn.style.animation = 'shake 0.5s ease';
  setTimeout(() => {
    btn.style.animation = '';
  }, 500);
}

// The shake keyframes live in styles/economy-inline.css.
