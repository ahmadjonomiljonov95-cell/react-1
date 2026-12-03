import React from 'react';

const topRowImages = [
  { id: 1, src: 'https://master-klass.vercel.app/c-3.jpg', alt: 'Loyiha 1' },
  { id: 2, src: 'https://master-klass.vercel.app/c-4.jpg', alt: 'Loyiha 2' },
  { id: 3, src: 'https://master-klass.vercel.app/c-5.jpg', alt: 'Loyiha 3' },
  { id: 4, src: 'https://master-klass.vercel.app/c-1.jpg', alt: 'Loyiha 4' },
  { id: 5, src: 'https://master-klass.vercel.app/c-2.jpg', alt: 'Loyiha 5' },
];

const bottomRowImages = [
  { id: 6, src: 'https://master-klass.vercel.app/c-6.jpg', alt: 'Loyiha 6' },
  { id: 7, src: 'https://master-klass.vercel.app/c-7.jpg', alt: 'Loyiha 7' },
  { id: 8, src: 'https://master-klass.vercel.app/c-8.jpg', alt: 'Loyiha 8' },
  { id: 9, src: 'https://master-klass.vercel.app/c-9.jpg', alt: 'Loyiha 9' },
  { id: 10, src: 'https://master-klass.vercel.app/c-10.jpg', alt: 'Loyiha 10' },
];

const PortfolioFooter = () => {
  return (
    <div className="portfolio-footer-wrapper">
      {/* Aylanuvchi loyihalar galereyasi */}
      <section className="portfolio-marquee-section" aria-label="Bajarilgan loyihalar">
        {/* 1-qator (chapga aylanadi) */}
        <div className="marquee-row">
          <div className="marquee-track scroll-left">
            {[...topRowImages, ...topRowImages].map((item, idx) => (
              <div className="marquee-card" key={`top-${item.id}-${idx}`}>
                <img src={item.src} alt={item.alt} />
              </div>
            ))}
          </div>
        </div>

        {/* 2-qator (o'ngga aylanadi) */}
        <div className="marquee-row">
          <div className="marquee-track scroll-right">
            {[...bottomRowImages, ...bottomRowImages].map((item, idx) => (
              <div className="marquee-card" key={`bottom-${item.id}-${idx}`}>
                <img src={item.src} alt={item.alt} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer qismi */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-left">
            <a href="/" className="logo">
              <div className="logo-top">
                <span>ISM</span>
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

            <p className="footer-tagline">
              3 yildan ortiq tajribaga ega <br />
              grafik dizayner
            </p>
          </div>

          <div className="footer-right">
            <div className="footer-socials">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-circle"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="social-circle"
                aria-label="Telegram"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z" />
                </svg>
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="social-circle"
                aria-label="YouTube"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45a2.75 2.75 0 0 0-1.94 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
                </svg>
              </a>
            </div>

            <div className="footer-contact-group">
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
        </div>
      </footer>
    </div>
  );
};

export default PortfolioFooter;