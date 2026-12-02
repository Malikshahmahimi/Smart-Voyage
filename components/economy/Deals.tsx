export default function Deals() {
  return (
    <section className="deals" id="deals">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">Live Flight Deals</div>
          <h2 className="section-title">
            {"Today's "}
            <span className="gold-text">Best Fares</span>
          </h2>
          <p className="section-subtitle">
            Grab these exclusive prices before they're gone. All fares include taxes and are available for immediate booking.
          </p>
        </div>
        <div className="deals-grid">
          <div className="deal-card reveal" style={{ transitionDelay: "0.1s" }}>
            <div className="deal-card-image">
              <img src="/images/dubai.png" alt="Dubai skyline at night" loading="lazy" />
              <span className="deal-badge">Hot Deal</span>
            </div>
            <div className="deal-card-body">
              <div className="deal-route">
                <div className="deal-city">
                  <div className="deal-iata">BOM</div>
                  <div className="deal-city-name">Mumbai</div>
                </div>
                <div className="deal-flight-icon">
                  <div className="deal-type">One Way</div>
                  <div className="deal-flight-line">
                    <span className="plane">✈</span>
                  </div>
                </div>
                <div className="deal-city">
                  <div className="deal-iata">DXB</div>
                  <div className="deal-city-name">Dubai</div>
                </div>
              </div>
              <div className="deal-price-row">
                <div>
                  <div className="deal-price-label">Starting from</div>
                  <div className="deal-price">₹9,999</div>
                </div>
                <a href="#contact" className="deal-book-btn">Book Now</a>
              </div>
            </div>
          </div>
          <div className="deal-card reveal" style={{ transitionDelay: "0.2s" }}>
            <div className="deal-card-image">
              <img src="/images/delhi.png" alt="India Gate, New Delhi" loading="lazy" />
              <span className="deal-badge">Popular</span>
            </div>
            <div className="deal-card-body">
              <div className="deal-route">
                <div className="deal-city">
                  <div className="deal-iata">BOM</div>
                  <div className="deal-city-name">Mumbai</div>
                </div>
                <div className="deal-flight-icon">
                  <div className="deal-type">One Way</div>
                  <div className="deal-flight-line">
                    <span className="plane">✈</span>
                  </div>
                </div>
                <div className="deal-city">
                  <div className="deal-iata">DEL</div>
                  <div className="deal-city-name">Delhi</div>
                </div>
              </div>
              <div className="deal-price-row">
                <div>
                  <div className="deal-price-label">Starting from</div>
                  <div className="deal-price">₹4,999</div>
                </div>
                <a href="#contact" className="deal-book-btn">Book Now</a>
              </div>
            </div>
          </div>
          <div className="deal-card reveal" style={{ transitionDelay: "0.3s" }}>
            <div className="deal-card-image">
              <img src="/images/kerala.png" alt="Kerala backwaters" loading="lazy" />
              <span className="deal-badge">Best Value</span>
            </div>
            <div className="deal-card-body">
              <div className="deal-route">
                <div className="deal-city">
                  <div className="deal-iata">BOM</div>
                  <div className="deal-city-name">Mumbai</div>
                </div>
                <div className="deal-flight-icon">
                  <div className="deal-type">One Way</div>
                  <div className="deal-flight-line">
                    <span className="plane">✈</span>
                  </div>
                </div>
                <div className="deal-city">
                  <div className="deal-iata">COK</div>
                  <div className="deal-city-name">Kerala</div>
                </div>
              </div>
              <div className="deal-price-row">
                <div>
                  <div className="deal-price-label">Starting from</div>
                  <div className="deal-price">₹3,999</div>
                </div>
                <a href="#contact" className="deal-book-btn">Book Now</a>
              </div>
            </div>
          </div>
          <div className="deal-card reveal" style={{ transitionDelay: "0.4s" }}>
            <div className="deal-card-image">
              <img src="/images/srinagar.png" alt="Srinagar Dal Lake" loading="lazy" />
              <span className="deal-badge">Scenic</span>
            </div>
            <div className="deal-card-body">
              <div className="deal-route">
                <div className="deal-city">
                  <div className="deal-iata">BOM</div>
                  <div className="deal-city-name">Mumbai</div>
                </div>
                <div className="deal-flight-icon">
                  <div className="deal-type">One Way</div>
                  <div className="deal-flight-line">
                    <span className="plane">✈</span>
                  </div>
                </div>
                <div className="deal-city">
                  <div className="deal-iata">SXR</div>
                  <div className="deal-city-name">Srinagar</div>
                </div>
              </div>
              <div className="deal-price-row">
                <div>
                  <div className="deal-price-label">Starting from</div>
                  <div className="deal-price">₹5,499</div>
                </div>
                <a href="#contact" className="deal-book-btn">Book Now</a>
              </div>
            </div>
          </div>
          <div className="deal-card reveal" style={{ transitionDelay: "0.5s" }}>
            <div className="deal-card-image">
              <img src="/images/jaipur.png" alt="Hawa Mahal, Jaipur" loading="lazy" />
              <span className="deal-badge">Trending</span>
            </div>
            <div className="deal-card-body">
              <div className="deal-route">
                <div className="deal-city">
                  <div className="deal-iata">BOM</div>
                  <div className="deal-city-name">Mumbai</div>
                </div>
                <div className="deal-flight-icon">
                  <div className="deal-type">One Way</div>
                  <div className="deal-flight-line">
                    <span className="plane">✈</span>
                  </div>
                </div>
                <div className="deal-city">
                  <div className="deal-iata">JAI</div>
                  <div className="deal-city-name">Jaipur</div>
                </div>
              </div>
              <div className="deal-price-row">
                <div>
                  <div className="deal-price-label">Starting from</div>
                  <div className="deal-price">₹4,499</div>
                </div>
                <a href="#contact" className="deal-book-btn">Book Now</a>
              </div>
            </div>
          </div>
          <div className="deal-card reveal" style={{ transitionDelay: "0.6s" }}>
            <div className="deal-card-image">
              <img src="/images/muscat.png" alt="Grand Mosque, Muscat" loading="lazy" />
              <span className="deal-badge">International</span>
            </div>
            <div className="deal-card-body">
              <div className="deal-route">
                <div className="deal-city">
                  <div className="deal-iata">BOM</div>
                  <div className="deal-city-name">Mumbai</div>
                </div>
                <div className="deal-flight-icon">
                  <div className="deal-type">One Way</div>
                  <div className="deal-flight-line">
                    <span className="plane">✈</span>
                  </div>
                </div>
                <div className="deal-city">
                  <div className="deal-iata">MCT</div>
                  <div className="deal-city-name">Muscat</div>
                </div>
              </div>
              <div className="deal-price-row">
                <div>
                  <div className="deal-price-label">Starting from</div>
                  <div className="deal-price">₹9,999</div>
                </div>
                <a href="#contact" className="deal-book-btn">Book Now</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
