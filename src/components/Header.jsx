import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        
        {/* Chap qism: Logo va mutaxassislik */}
        <div className="header-left">
          <a href="/" className="logo">
            <div className="logo-top">
              <span>ISM</span>
              {/* "O" harfi o'rnidagi maxsus ko'k ikonka */}
              <svg className="logo-o-icon" viewBox="0 0 24 24" fill="none">
                <path 
                  d="M4.5 9.5C5.6 6.3 8.5 4 12 4C15.5 4 18.4 6.3 19.5 9.5" 
                  stroke="#38BDF8" 
                  strokeWidth="3.2" 
                  strokeLinecap="round"
                />
                <path 
                  d="M19.5 14.5C18.4 17.7 15.5 20 12 20C8.5 20 5.6 17.7 4.5 14.5" 
                  stroke="#38BDF8" 
                  strokeWidth="3.2" 
                  strokeLinecap="round"
                />
              </svg>
              <span>IL</span>
            </div>
            <div className="logo-bottom">MAHMUDJONOV</div>
          </a>

          <p className="header-tagline">
            3 yildan ortiq tajribaga ega <br />
            grafik dizayner
          </p>
        </div>

        {/* O'ng qism: Aloqa ma'lumotlari */}
        <div className="header-right">
          <div className="contact-info">
            <span className="contact-label">Biz bilan bog‘laning:</span>
            <a href="tel:+998998213391" className="contact-phone">
              +998 99 821 33 91
            </a>
          </div>

          <a href="tel:+998998213391" className="phone-icon-link" aria-label="Qo'ng'iroq qilish">
            <svg className="phone-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect x="6" y="2" width="12" height="20" rx="2.5" />
              <circle cx="12" cy="18" r="1" fill="currentColor" />
            </svg>
          </a>
        </div>

      </div>
    </header>
  );
};

export default Header;