export default function Destinations() {
  return (
    <section className="p-destinations" id="p-destinations">
      <div className="container">
        <div className="p-dest-header">
          <div className="p-dest-header-left">
            <h2 className="p-dest-title">Popular destinations</h2>
            <p className="p-dest-sub">Average prices based on current month statistics</p>
          </div>
        </div>
        <div className="p-dest-tabs">
          <button className="p-dest-tab active" data-region="europe">Europe</button>
          <button className="p-dest-tab" data-region="oceania">Oceania</button>
          <button className="p-dest-tab" data-region="middleeast">Middle East</button>
          <button className="p-dest-tab" data-region="asia">Asia</button>
          <button className="p-dest-tab" data-region="africa">Africa</button>
          <button className="p-dest-tab" data-region="indian">Indian Subcontinent</button>
          <button className="p-dest-tab" data-region="northafrica">Northern Africa</button>
        </div>
        <div className="p-dest-cards-outer">
          <div className="p-dest-cards" id="dest-cards">
            <div className="p-dest-region" data-region="europe">
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80" alt="Paris, France" />
                  <span className="p-dest-badge">22% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Paris, France</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹1,20,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹93,600
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80" alt="London, UK" />
                  <span className="p-dest-badge">18% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">London, UK</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹1,10,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹89,999
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&q=80" alt="Frankfurt, Germany" />
                  <span className="p-dest-badge">25% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Frankfurt, Germany</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹1,05,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹78,750
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-dest-region hidden" data-region="oceania">
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600&q=80" alt="Sydney, Australia" />
                  <span className="p-dest-badge">20% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Sydney, Australia</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹1,80,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹1,44,000
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=600&q=80" alt="Auckland, New Zealand" />
                  <span className="p-dest-badge">15% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Auckland, New Zealand</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹2,00,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹1,70,000
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1545044846-351ba102b6d5?w=600&q=80" alt="Melbourne, Australia" />
                  <span className="p-dest-badge">28% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Melbourne, Australia</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹1,75,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹1,26,000
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
            </div>
            {" "}
            <div className="p-dest-region hidden" data-region="middleeast">
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80" alt="Dubai, UAE" />
                  <span className="p-dest-badge">30% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Dubai, UAE</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹55,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹38,500
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://t4.ftcdn.net/jpg/01/95/97/53/360_F_195975314_qORv0wnTg5Wbzbns0iSOR69huHJjKog1.jpg" alt="Doha, Qatar" />
                  <span className="p-dest-badge">24% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Doha, Qatar</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹60,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹45,600
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://media.istockphoto.com/id/1143221045/photo/beautiful-high-angle-view-of-modern-skyscrapers-in-abu-dhabi-taken-from-a-helicopter-marina.jpg?s=612x612&w=0&k=20&c=Ymri3v25e87nF00FKYZW9UJ5z2LyblUBoHsOosw-CDM=" alt="Abu Dhabi, UAE" />
                  <span className="p-dest-badge">20% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Abu Dhabi, UAE</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹52,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹41,600
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
            </div>
            {" "}
            <div className="p-dest-region hidden" data-region="asia">
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&q=80" alt="Singapore" />
                  <span className="p-dest-badge">15% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Singapore</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹50,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹42,999
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://media.istockphoto.com/id/2215493359/photo/aerial-view-of-tokyo-cityscape-with-fuji-mountain-in-japan.jpg?s=612x612&w=0&k=20&c=2f5uTGsHR0ORPYezw15Qrlgl0OaHTiKGkC7WjtmWXgA=" alt="Tokyo, Japan" />
                  <span className="p-dest-badge">22% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Tokyo, Japan</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹95,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹74,100
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.pexels.com/photos/32105270/pexels-photo-32105270.jpeg?cs=srgb&dl=pexels-khanishaan-32105270.jpg&fm=jpg" alt="Bangkok, Thailand" />
                  <span className="p-dest-badge">32% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Bangkok, Thailand</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹45,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹30,600
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
            </div>
            {" "}
            <div className="p-dest-region hidden" data-region="africa">
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=600&q=80" alt="Nairobi, Kenya" />
                  <span className="p-dest-badge">26% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Nairobi, Kenya</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹80,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹59,200
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80" alt="Cape Town, South Africa" />
                  <span className="p-dest-badge">20% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Cape Town, S. Africa</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹95,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹76,000
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1618945524163-32451704cbb8?w=600&q=80" alt="Lagos, Nigeria" />
                  <span className="p-dest-badge">18% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Lagos, Nigeria</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹88,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹72,160
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
            </div>
            {" "}
            <div className="p-dest-region hidden" data-region="indian">
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1562979314-bee7453e911c?w=600&q=80" alt="Mumbai, India" />
                  <span className="p-dest-badge">20% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Mumbai, India</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹28,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹22,400
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1597040663342-45b6af3d91a5?w=600&q=80" alt="Delhi, India" />
                  <span className="p-dest-badge">25% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Delhi, India</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹24,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹18,000
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1558431382-27e303142255?w=600&q=80" alt="Kolkata, India" />
                  <span className="p-dest-badge">18% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Kolkata, India</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹20,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹16,400
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://t3.ftcdn.net/jpg/05/53/80/46/360_F_553804628_lq0I8lw9gVyHZx8lY5XPCKImbNb8wQ6Z.jpg" alt="Colombo, Sri Lanka" />
                  <span className="p-dest-badge">20% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Colombo, Sri Lanka</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹28,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹22,400
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80" alt="Kathmandu, Nepal" />
                  <span className="p-dest-badge">25% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Kathmandu, Nepal</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹22,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹16,500
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.pexels.com/photos/32105270/pexels-photo-32105270.jpeg?cs=srgb&dl=pexels-khanishaan-32105270.jpg&fm=jpg" alt="Dhaka, Bangladesh" />
                  <span className="p-dest-badge">18% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Dhaka, Bangladesh</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹20,000</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹16,400
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
            </div>
            {" "}
            <div className="p-dest-region hidden" data-region="northafrica">
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://www.journalofnomads.com/wp-content/uploads/2020/01/Ait-Ben-Haddou-Morocco-1024x768.jpg" alt=" Casablanca, Morocco" />
                  <span className="p-dest-badge">18% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Casablanca, Morocco</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹2,86,500</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹2,34,930
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://images.unsplash.com/photo-1527838832700-5059252407fa?w=600&q=80" alt="Algiers, Algeria" />
                  <span className="p-dest-badge">32% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Algiers, Algeria</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹2,87,492</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹1,95,494
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
              <div className="p-dest-card">
                <div className="p-dest-img-wrap">
                  <img src="https://thumbs.dreamstime.com/b/sidi-bou-said-boasts-luxury-restaurants-amazing-viewpoints-overlooking-its-beaches-port-cap-bon-seen-horizon-tunisia-100203689.jpg" alt="Tunis, Tunisia" />
                  <span className="p-dest-badge">36% OFF</span>
                </div>
                <div className="p-dest-info">
                  <div className="p-dest-city">Tunis, Tunisia</div>
                  <div className="p-dest-regular">
                    {"Regular price "}
                    <s>₹3,26,892</s>
                  </div>
                  <div className="p-dest-bottom">
                    <div className="p-dest-price">
                      ₹2,09,211
                      <sup>*</sup>
                    </div>
                    <a href="tel:+917738836277" className="p-dest-btn">View ›</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ marginTop: "36px" }}>
          <a href="tel:+917738836277" className="p-dest-more">More Deals ›</a>
        </div>
      </div>
    </section>
  );
}
