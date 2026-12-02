export default function Reviews() {
  return (
    <section className="p-trusted" id="p-reviews">
      <div className="container">
        <div className="p-trusted-header p-reveal">
          <h2 className="p-trusted-title">
            <span className="p-trusted-green">Trusted</span>
            {" by Thousands of Business Class Travelers Worldwide"}
          </h2>
          <p className="p-trusted-sub">Our service is built on trust, backed by leading security technologies</p>
        </div>
        <div className="p-trusted-outer p-reveal">
          <button className="p-trusted-arrow" id="rev-prev">‹</button>
          <div className="p-trusted-box">
            <div className="p-trusted-tp-row">
              <div className="p-trusted-tp-brand">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#00b67a">
                  <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
                </svg>
                <span className="p-trusted-tp-name">Trustpilot</span>
              </div>
              <div className="p-trusted-tp-stars">
                <span className="p-trusted-star">★</span>
                <span className="p-trusted-star">★</span>
                <span className="p-trusted-star">★</span>
                <span className="p-trusted-star">★</span>
                <span className="p-trusted-star half">★</span>
              </div>
              <span className="p-trusted-inline-row">
                <span className="p-trusted-excellent">Excellent</span>
                {" "}
                <span className="p-trusted-divider">|</span>
                {" "}
                <span className="p-trusted-rated">Rated 4.7</span>
              </span>
            </div>
            <div className="p-trusted-reviews-grid-wrap">
              <div className="p-trusted-reviews-grid" id="rev-grid" />
            </div>
          </div>
          <button className="p-trusted-arrow" id="rev-next">›</button>
        </div>
      </div>
    </section>
  );
}
