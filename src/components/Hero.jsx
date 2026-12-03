import React from 'react';
// O'zingizning rasmingiz yo'lini shu yerga ko'rsatasiz:
// import speakerImg from '../assets/ismoil.png';

const Hero = () => {
  return (
    <section className="hero">
      {/* Orqa fondagi xira dizayn interfeysi effekti */}
      <div className="hero-bg-overlay"></div>

      <div className="hero-container">
        {/* Chap qism: Matnlar va sana */}
        <div className="hero-left">
          <div className="hero-meta">
            <span className="hero-date">20-21-22-iyun</span>
            
            <div className="hero-time">
              <span>20:00</span>
              <svg className="clock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <polyline points="12 7 12 12 15 14" />
              </svg>
            </div>

            <span className="hero-badge">ONLINE</span>
          </div>

          <h1 className="hero-title">Grafik Dizayn</h1>
          <p className="hero-subtitle">SOHASIGA KIRISH</p>

          <div className="hero-author">
            {/* Qizil chaqmoq ikonkasi */}
            <svg className="bolt-icon" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <div className="author-text">
              <span className="author-name">Ismoil Mahmudjonovdan</span>
              <strong className="course-type">Bepul Master-Klass</strong>
            </div>
          </div>
        </div>

        {/* O'ng qism: Spiker rasmi va suzuvchi ikonkalar */}
        <div className="hero-right">
          <div className="speaker-wrapper">
            {/* Doira ramka */}
            <div className="speaker-circle"></div>

            {/* Spiker rasmi (o'zingizning PNG rasmingizni qo'yasiz) */}
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/5/52/Spider-Man.jpg?utm_source=ru.wikiquote.org&utm_campaign=index&utm_content=original" 
              alt="Ismoil Mahmudjonov" 
              className="speaker-img" 
            />

            {/* Illustrator (Ai) ikonkasi */}
            <div className="floating-icon icon-ai">Ai</div>

            {/* Photoshop (Ps) ikonkasi */}
            <div className="floating-icon icon-ps">Ps</div>

            {/* Yashil qalam (Pen/Pencil) ikonkasi */}
            <div className="floating-icon icon-pen">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;