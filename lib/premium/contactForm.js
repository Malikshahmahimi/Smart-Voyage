// Chat bubble and contact form, both open WhatsApp.

export function initContactForm() {
  // ===== CHAT BUBBLE → WHATSAPP =====
  const chatBubble = document.getElementById('chat-bubble');
  if (chatBubble) {
    chatBubble.addEventListener('click', () => {
      window.open('https://wa.me/917738836277?text=Hi%20Smart%20Voyage%2C%20I%20have%20a%20question%20about%20business%20class%20flights.', '_blank');
    });
  }

  // ===== CONTACT FORM → WHATSAPP =====
  const contactForm = document.getElementById('premium-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(contactForm);
      const name = contactForm.querySelector('input[type="text"]')?.value || '';
      const msg = `Hi Smart Voyage, I'm ${name}. I'd like to book a premium flight.`;
      window.open(`https://wa.me/917738836277?text=${encodeURIComponent(msg)}`, '_blank');
    });
  }
}
