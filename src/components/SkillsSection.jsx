import React from 'react';

const SkillsSection = ({ onJoinClick }) => {
  return (
    <section className="skills-section">
      <div className="skills-container">

        {/* Yuqori marker va sarlavha */}
        <div className="skills-marker">
          <svg className="skills-marker-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="8" y1="13" x2="15" y2="13" />
            <line x1="8" y1="17" x2="12" y2="17" />
          </svg>
          <span className="skills-marker-line"></span>
          <span className="skills-marker-dots">
            <i></i>
            <i></i>
          </span>
        </div>

        <h2 className="skills-heading">
          <span className="skills-heading-bold">3 kunlik Master-Klassda</span>
          <span className="skills-heading-light">siz quyidagi bilimlarga ega bo‘lasiz:</span>
        </h2>

        {/* 2 qatorli setka */}
        <div className="skills-grid">

          {/* 1-element */}
          <div className="skill-item">
            <span className="skill-check" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="9" />
                <polyline points="8.5 11.5 12 15 15.5 11.5" />
              </svg>
            </span>
            <p className="skill-text">
              Grafik dizayner bo‘lish uchun nimalarni bilish kerak
            </p>
          </div>

          {/* 2-element */}
          <div className="skill-item">
            <span className="skill-check" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="9" />
                <polyline points="8.5 11.5 12 15 15.5 11.5" />
              </svg>
            </span>
            <p className="skill-text">
              Fotoshopdagi boshlang‘ich barcha elementlarni qo‘llash
            </p>
          </div>

          {/* 3-element */}
          <div className="skill-item">
            <span className="skill-check" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="9" />
                <polyline points="8.5 11.5 12 15 15.5 11.5" />
              </svg>
            </span>
            <p className="skill-text">
              Rasmlarni PNG holatga o‘tkazish (Orqa fonni kesish)
            </p>
          </div>

          {/* 4-element: Bonus + sovg'a qutisi */}
          <div className="skill-item skill-item-bonus">
            <div className="bonus-left">
              <span className="skill-check" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="12" cy="12" r="9" />
                  <polyline points="8.5 11.5 12 15 15.5 11.5" />
                </svg>
              </span>
              <span className="skill-text">Bonus</span>
            </div>

            <div className="bonus-gift" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none">
                <defs>
                  <radialGradient id="giftGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#facc15" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="32" cy="34" r="28" fill="url(#giftGlow)" />
                {/* Quti pastki qismi */}
                <rect x="17" y="29" width="30" height="21" rx="3" fill="#18181b" stroke="#3f3f46" strokeWidth="1.5" />
                {/* Quti qopqog'i */}
                <rect x="15" y="23" width="34" height="7" rx="2" fill="#27272a" stroke="#52525b" strokeWidth="1.5" />
                {/* Tasma (chiziq) */}
                <rect x="29.5" y="23" width="5" height="27" fill="#facc15" />
                {/* Bant */}
                <path d="M32 23C29 17 21 16 21 20.5C21 23 27 23 32 23Z" fill="#fde047" />
                <path d="M32 23C35 17 43 16 43 20.5C43 23 37 23 32 23Z" fill="#facc15" />
              </svg>
            </div>
          </div>

          {/* 5-element */}
          <div className="skill-item">
            <span className="skill-check" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="9" />
                <polyline points="8.5 11.5 12 15 15.5 11.5" />
              </svg>
            </span>
            <p className="skill-text">
              O‘zingizni go‘yoki Dubayda turgandek qilib dizayn qilish
            </p>
          </div>

          {/* 6-element: Narx va tugma */}
          <div className="skill-item skill-item-cta">
            <div className="skills-price-row">
              <span className="skills-price-free">BEPUL</span>
              <span className="skills-price-old">300.000 SO'M</span>
            </div>

            <button
              type="button"
              className="skills-cta-btn"
              onClick={onJoinClick}
            >
              ISHTIROK ETISH
            </button>
          </div>

        </div>

        {/* Pastki bo'lim ajratgichi va sarlavha */}
        <div className="portfolio-divider">
          <svg className="palette-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 2.5a9.5 9.5 0 0 0 0 19h1.2a2.3 2.3 0 0 0 2.3-2.3 2.2 2.2 0 0 0-.6-1.6 2.2 2.2 0 0 1 1.6-3.7H18a3.5 3.5 0 0 0 3.5-3.5A7.9 7.9 0 0 0 12 2.5z" />
            <circle cx="8" cy="10.5" r="1.1" fill="currentColor" stroke="none" />
            <circle cx="11.5" cy="7.5" r="1.1" fill="currentColor" stroke="none" />
            <circle cx="15.5" cy="8.5" r="1.1" fill="currentColor" stroke="none" />
          </svg>

          <div className="portfolio-line-row">
            <span className="portfolio-line"></span>
            <span className="portfolio-dots">
              <i></i>
              <i></i>
            </span>
          </div>
        </div>

        <h3 className="portfolio-title">Bajarilgan loyihalardan misollar:</h3>

      </div>
    </section>
  );
};

export default SkillsSection;