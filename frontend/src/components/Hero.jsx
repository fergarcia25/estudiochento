function Hero() {
  const scrollToServicios = (e) => {
    e.preventDefault();
    document.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="hero-subtitle">Desarrollo web profesional</span>
        <h1 className="hero-title">Vendé por internet</h1>
        <p className="hero-description">Aumentá tus ventas con una plataforma web</p>
        <a href="#servicios" className="hero-cta" onClick={scrollToServicios}>
          Comenzar
        </a>
      </div>

      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          background: url('/images/bg-home-tropical.jpg') no-repeat center bottom / cover;
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: var(--gradient-white);
          opacity: 0.1;
        }
        .hero-content {
          position: relative;
          z-index: 1;
          padding: 0 24px;
          max-width: 720px;
        }
        .hero-subtitle {
          display: inline-block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.85);
          margin-bottom: 16px;
        }
        .hero-title {
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-weight: 800;
          color: var(--white);
          line-height: 1.1;
          margin-bottom: 16px;
        }
        .hero-description {
          font-size: 14px;
          color: rgba(255,255,255,0.8);
          margin-bottom: 32px;
        }
        .hero-cta {
          display: inline-block;
          background: var(--primary);
          color: var(--white);
          padding: 14px 48px;
          border-radius: 50px;
          font-size: 15px;
          font-weight: 600;
          transition: var(--transition);
          cursor: pointer;
        }
        .hero-cta:hover {
          background: var(--dark);
          color: var(--white);
          transform: translateY(-2px);
        }
      `}</style>
    </section>
  );
}

export default Hero;
