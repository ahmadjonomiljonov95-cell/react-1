import React from 'react';

const AboutSection = ({ onRegisterClick }) => {
  return (
    <section className="about-section">
      <div className="about-container">
        
        {/* 1-qism: 3 kunlik Master-Klassda siz */}
        <div className="benefits-row">
          <div className="benefits-left">
            <h2 className="benefits-title">3 kunlik Master-Klassda siz:</h2>
            
            <ul className="benefits-list">
              <li className="benefit-item">
                <span className="shield-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                  </svg>
                </span>
                <span>Grafik dizayn qanday sohaligini tushunib olasiz;</span>
              </li>

              <li className="benefit-item">
                <span className="shield-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                  </svg>
                </span>
                <span>Fotoshopda ilk ishlaringizni qila olasiz;</span>
              </li>

              <li className="benefit-item">
                <span className="shield-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                  </svg>
                </span>
                <span>Grafik dizayn orqali daromad qilish yo‘llarini o‘rganib olasiz.</span>
              </li>
            </ul>
          </div>

          <div className="benefits-right">
            <div className="price-row">
              <span className="price-free">BEPUL</span>
              <span className="price-old">300.000 SO'M</span>
            </div>

            <button className="cta-button" onClick={onRegisterClick}>
              ISHTIROK ETISH
            </button>
          </div>
        </div>

        {/* 2-qism: Ismoil Mahmudjonov haqida */}
        <div className="speaker-about">
          {/* Dekorativ chiziq va hujjat ikonkasi */}
          <div className="divider-line-wrapper">
            <svg className="doc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="8" y1="13" x2="16" y2="13" />
              <line x1="8" y1="17" x2="12" y2="17" />
            </svg>
            <div className="white-line"></div>
            <div className="white-dots">
              <span></span>
              <span></span>
            </div>
          </div>

          <h2 className="speaker-heading">
            <span className="heading-light">ISMOIL MAHMUDJONOV</span>
            <span className="heading-bold">HAQIDA</span>
          </h2>

          {/* 3 ta oq kartochka */}
          <div className="cards-grid">
            {/* 1-kartochka */}
            <div className="info-card">
              <div className="card-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  <path d="M12 13.5c-1.5-1.2-2.5-2.1-2.5-3.1a1.4 1.4 0 0 1 2.5-.8 1.4 1.4 0 0 1 2.5.8c0 1-1 1.9-2.5 3.1z" />
                </svg>
              </div>
              <p className="card-text">
                Grafik dizayn sohasida 120 dan oshiq muvaffaqiyatli loyihalar.
              </p>
            </div>

            {/* 2-kartochka */}
            <div className="info-card">
              <div className="card-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 3v18h18" />
                  <polyline points="7 14 11 10 15 13 20 8" />
                </svg>
              </div>
              <p className="card-text">
                Grafik dizayn sohasida 4 yillik tajriba
              </p>
            </div>

            {/* 3-kartochka */}
            <div className="info-card">
              <div className="card-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                  <line x1="12" y1="20" x2="21" y2="20" />
                </svg>
              </div>
              <p className="card-text">
                10 dan ortiq Logolar muallifi
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;