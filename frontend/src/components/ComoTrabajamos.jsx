const STEPS = [
  {
    title: 'Comunicación',
    tagline: 'Contanos tu idea a desarrollar',
    desc: 'Es fundamental la buena comunicación para comprender mejor las ideas a llevar a cabo. Aquí definimos los alcances del desarrollo y organizamos el material disponible.',
    image: '/images/team-image1.jpg',
  },
  {
    title: 'Diseño y Propuesta',
    tagline: 'Le damos forma a tu idea',
    desc: 'Evaluamos tu idea y diseñamos una propuesta personalizada que cumpla con todos los requerimientos solicitados, definiendo costos, tiempo y etapas del desarrollo a comenzar.',
    image: '/images/team-image2.jpg',
  },
  {
    title: 'Desarrollo',
    tagline: 'Manos a la obra',
    desc: 'Comenzamos con el desarrollo de la propuesta cumpliendo las etapas pautadas previamente e informándote de los avances hasta dejar tu proyecto listo y funcionando en la web.',
    image: '/images/team-image3.jpg',
  },
];

function ComoTrabajamos() {
  return (
    <section id="como-trabajamos" className="section como-trabajamos">
      <div className="container">
        <div className="section-title">
          <h2>Cómo trabajamos</h2>
        </div>

        <div className="steps-grid">
          {STEPS.map((step, i) => (
            <div key={i} className={`step-card ${i % 2 === 0 ? 'step-up' : 'step-down'}`}>
              <div className="step-img">
                <img src={step.image} alt={step.title} loading="lazy" />
              </div>
              <div className="step-content">
                <div className="step-number">0{i + 1}</div>
                <h3 className="step-title">{step.title}</h3>
                <span className="step-tagline">{step.tagline}</span>
                <p className="step-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .como-trabajamos {
          background: var(--bg);
        }
        .steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0;
          max-width: 960px;
          margin: 0 auto;
        }
        .step-card {
          background: var(--white);
          overflow: hidden;
          position: relative;
        }
        .step-card img {
          width: 100%;
          height: 240px;
          object-fit: cover;
        }
        .step-up .step-content {
          padding: 36px 32px 48px;
          position: relative;
        }
        .step-up .step-content::before {
          content: '';
          position: absolute;
          top: -15px;
          left: 50%;
          transform: translateX(-50%);
          border: 15px solid transparent;
          border-bottom-color: var(--white);
        }
        .step-down {
          display: flex;
          flex-direction: column;
        }
        .step-down .step-content {
          padding: 36px 32px 48px;
          order: 2;
          position: relative;
        }
        .step-down .step-content::after {
          content: '';
          position: absolute;
          bottom: -15px;
          left: 50%;
          transform: translateX(-50%);
          border: 15px solid transparent;
          border-top-color: var(--white);
        }
        .step-number {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--primary);
          opacity: 0.2;
          line-height: 1;
          margin-bottom: 8px;
        }
        .step-title {
          font-size: 1.3rem;
          font-weight: 600;
          margin-bottom: 4px;
        }
        .step-tagline {
          display: block;
          font-size: 15px;
          font-weight: 500;
          color: var(--primary);
          margin-bottom: 12px;
        }
        .step-desc {
          font-size: 14px;
          color: var(--gray);
          line-height: 1.7;
        }

        @media (max-width: 768px) {
          .steps-grid {
            grid-template-columns: 1fr;
            gap: 0;
          }
          .step-card img { height: 200px; }
          .step-down .step-content::after { display: none; }
          .step-up .step-content::before { display: none; }
          .step-card:last-child {
            display: flex;
            flex-direction: column-reverse;
          }
          .step-card:last-child .step-content::after {
            display: block;
            top: -15px;
            bottom: auto;
            border-top-color: transparent;
            border-bottom-color: var(--white);
          }
        }
      `}</style>
    </section>
  );
}

export default ComoTrabajamos;
