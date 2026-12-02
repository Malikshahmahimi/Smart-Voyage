export default function Contact() {
  return (
    <section className="p-contact" id="p-contact">
      <div className="container">
        <h2 className="p-contact-title p-reveal">Contact Us</h2>
        <p className="p-contact-desc p-reveal">
          Want to travel business class for less? Contact our experts for exclusive deals.
          <br />
          {" Submit your details below for a call back in 15 minutes and save up to 60%*OFF!"}
        </p>
        <div className="p-contact-cards p-reveal">
          <div className="p-contact-card">
            <div className="p-contact-card-icon">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="white">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
              </svg>
            </div>
            <h3 className="p-contact-card-title">Chat</h3>
            <p className="p-contact-card-text">
              If you have any urgent questions, please write to our chat, our agents will help you as soon as possible.
            </p>
            <div className="p-contact-card-divider" />
            <a href="https://wa.me/917738836277" target="_blank" className="p-contact-card-link">Start a chat ›</a>
          </div>
          <div className="p-contact-card">
            <div className="p-contact-card-icon">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="white">
                <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
              </svg>
            </div>
            <h3 className="p-contact-card-title">Phone Call or Callback</h3>
            <p className="p-contact-card-text">
              {"Get in touch with our customer support directly via India toll free: "}
              <a href="tel:+917738836277" className="p-contact-inline-link">
                <strong>+91 77388 36277</strong>
              </a>
              {" or request a Callback"}
            </p>
            <div className="p-contact-card-divider" />
            <a href="tel:+917738836277" className="p-contact-card-link">Immediate Callback ›</a>
          </div>
          <div className="p-contact-card">
            <div className="p-contact-card-icon">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="white">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </div>
            <h3 className="p-contact-card-title">Contact via Email</h3>
            <p className="p-contact-card-text">
              {"Send us your inquiries anytime: "}
              <a href="mailto:smartvoyageofficial@gmail.com" className="p-contact-inline-link">
                <strong>smartvoyageofficial@gmail.com</strong>
              </a>
            </p>
            <div className="p-contact-card-divider" />
            <a href="mailto:smartvoyageofficial@gmail.com" className="p-contact-card-link">Send Email ›</a>
          </div>
        </div>
      </div>
    </section>
  );
}
