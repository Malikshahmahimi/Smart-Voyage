// Economy enquiry form: saves the request (/api/leads), then offers WhatsApp. Shakes on errors.

/* ============================================
   CONTACT FORM
   ============================================ */
export function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const formSuccess = document.getElementById('form-success');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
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
    const errorEl = document.getElementById('form-error');
    if (errorEl) errorEl.textContent = '';
    btnText.textContent = 'Sending...';
    submitBtn.disabled = true;

    const whatsappMsg = encodeURIComponent(
      `Hi Smart Voyage,

` +
      `I'd like real fares for:
` +
      `Name: ${data.name}
` +
      `Phone: ${data.phone}
` +
      `From: ${data.from}
` +
      `To: ${data.to}
` +
      `Date: ${data.date}
` +
      `Trip Type: ${data.tripType || 'One Way'}
` +
      `Passengers: ${data.passengers || '1'}
` +
      `Class: ${data.travelClass || 'Economy'}
` +
      (data.notes ? `Notes: ${data.notes}
` : '') +
      `
Thank you!`
    );

    try {
      // Save the request first, so it is never lost even if WhatsApp doesn't open
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'contact-economy',
          name: data.name, phone: data.phone, from: data.from, to: data.to, depart: data.date,
          trip: data.tripType, travellers: data.passengers, cabin: data.travelClass || 'Economy',
          note: data.notes, website: data.website,
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.success) throw new Error(result.error || 'Could not send your request.');

      const ref = document.getElementById('form-ref');
      if (ref && result.ref) ref.textContent = ` (reference ${result.ref})`;
      const wa = document.getElementById('form-wa-link');
      if (wa) wa.href = `https://wa.me/917738836277?text=${whatsappMsg}`;
      form.querySelectorAll('.form-row, .form-group, .form-submit-row').forEach(el => { el.style.display = 'none'; });
      formSuccess.classList.add('show');
    } catch (err) {
      if (errorEl) errorEl.textContent = `${err.message} You can also WhatsApp us on +91 77388 36277.`;
      shakeButton(submitBtn);
    } finally {
      btnText.textContent = 'Get my fares';
      submitBtn.disabled = false;
    }
  });
}

function shakeButton(btn) {
  btn.style.animation = 'shake 0.5s ease';
  setTimeout(() => {
    btn.style.animation = '';
  }, 500);
}

// The shake keyframes live in styles/economy-inline.css.
