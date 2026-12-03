import React from 'react';

const MasterClassAbout = ({ onJoinClick }) => {
  return (
    <section className="mc-about-section">
      <div className="mc-about-container">

        {/* Master-klass afzalliklari va narx qismi */}
        <div className="mc-top-row">
          <div className="mc-benefits">
            <h2 className="mc-benefits-title">3 kunlik Master-Klassda siz:</h2>

            <ul className="mc-benefits-list">
              <li className="mc-benefit-item">
                <span className="mc-check-circle" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="8.5 11.5 12 15 15.5 11.5" />
                  </svg>
                </span>
                <span>Grafik dizayn qanday sohaligini tushunib olasiz;</span>
              </li>

              <li className="mc-benefit-item">
                <span className="mc-check-circle" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="8.5 11.5 12 15 15.5 11.5" />
                  </svg>
                </span>
                <span>Fotoshopda ilk ishlaringizni qila olasiz;</span>
              </li>

              <li className="mc-benefit-item">
                <span className="mc-check-circle" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="8.5 11.5 12 15 15.5 11.5" />
                  </svg>
                </span>
                <span>Grafik dizayn orqali daromad qilish yo‘llarini o‘rganib olasiz.</span>
              </li>
            </ul>
          </div>

          <div className="mc-pricing">
            <div className="mc-price-box">
              <span className="mc-price-now">BEPUL</span>
              <span className="mc-price-was">300.000 SO'M</span>
            </div>

            <button
              type="button"
              className="mc-join-btn"
              onClick={onJoinClick}
            >
              ISHTIROK ETISH
            </button>
          </div>
        </div>

        {/* Ismoil Mahmudjonov haqida qismi */}
        <div className="mc-bio-block">
          <div className="mc-section-marker">
            <svg className="mc-marker-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="8" y1="13" x2="15" y2="13" />
              <line x1="8" y1="17" x2="12" y2="17" />
            </svg>
            <span className="mc-marker-line"></span>
            <span className="mc-marker-dots">
              <i></i>
              <i></i>
            </span>
          </div>

          <h2 className="mc-bio-title">
            <span className="mc-bio-title-thin">ISMOIL MAHMUDJONOV</span>
            <span className="mc-bio-title-strong">HAQIDA</span>
          </h2>

          <div className="mc-cards">
            <article className="mc-card">
              <div className="mc-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  <path d="M12 13.8c-1.4-1.1-2.3-2-2.3-2.9a1.3 1.3 0 0 1 2.3-.7 1.3 1.3 0 0 1 2.3.7c0 .9-.9 1.8-2.3 2.9z" />
                </svg>
              </div>
              <p className="mc-card-desc">
                Grafik dizayn sohasida 120 dan oshiq muvaffaqiyatli loyihalar.
              </p>
            </article>

            <article className="mc-card">
              <div className="mc-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 3v18h18" />
                  <polyline points="7 14 11 10 15 13 20 8" />
                </svg>
              </div>
              <p className="mc-card-desc">
                Grafik dizayn sohasida 4 yillik tajriba
              </p>
            </article>

            <article className="mc-card">
              <div className="mc-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                  <line x1="12" y1="20" x2="21" y2="20" />
                </svg>
              </div>
              <p className="mc-card-desc">
                10 dan ortiq Logolar muallifi
              </p>
            </article>
          </div>
        </div>

      </div>
    </section>
  );
};

export default MasterClassAbout;