import { useState } from 'react';

const TABS = [
  {
    id: 'web',
    label: 'Web',
    items: [
      { title: 'Páginas institucionales / landing', desc: 'Desarrollo de páginas web express. Ideal para pymes o nuevos emprendedores debido a su rápida elaboración. Creación de landing para campañas publicitarias.' },
      { title: 'Blog / web de noticias / catálogos', desc: 'Pensado para empresas con un catálogo de productos/servicios, páginas de diarios y revistas o webs con formato de blog.' },
      { title: 'Proyectos personalizados', desc: 'Creamos proyectos únicos y personalizados. Si tenés una idea distinta, no dudes en escribirnos, nosotros te ayudamos a llevarla a cabo.' },
    ],
  },
  {
    id: 'tiendas',
    label: 'Tiendas',
    items: [
      { title: 'Tiendas personalizadas', desc: 'Lleva tu negocio a internet, creamos tu propia tienda personalizada para que puedas vender desde tu página web. Podrás manejar toda la información de tus ventas y productos desde el gestor de la tienda.' },
      { title: 'Integración de e-commerce', desc: 'Creamos tu tienda con las herramientas de e-commerce más relevantes del mercado actual: Magento, Prestashop, WooCommerce, entre otros.' },
    ],
  },
  {
    id: 'soporte',
    label: 'Soporte',
    items: [
      { title: 'Soporte y Mantenimiento web', desc: 'Brindamos soporte y mantenimiento a la mayoría de nuestros clientes.' },
      { title: 'Servicio de Hosting', desc: 'Creación de entorno y servicio de hosting los 365 días del año.' },
      { title: 'Dominios y subdominios', desc: 'Registro y alta de dominio, creación de subdominios y configuraciones generales.' },
    ],
  },
  {
    id: 'plus',
    label: 'Plus',
    items: [
      { title: 'Diseño Responsive', desc: 'Todos nuestros desarrollos cumplen con el protocolo "responsive design", lo cual significa que tendrán siempre una correcta visualización en celulares, tablet y PC.' },
      { title: 'Tecnologías y tendencias actuales', desc: 'Estamos continuamente actualizando nuestras tecnologías de desarrollo para estar siempre a la par de las tendencias actuales en el mundo.' },
      { title: 'Fácil de usar', desc: 'A la hora de cualquier desarrollo utilizamos este concepto, siempre hacer un sitio amigable en donde el usuario pueda realizar cualquier acción fácilmente.' },
    ],
  },
];

function Servicios() {
  const [active, setActive] = useState(TABS[0].id);

  const current = TABS.find((t) => t.id === active);

  return (
    <section id="servicios" className="section servicios">
      <div className="container">
        <div className="section-title">
          <h2>Servicios</h2>
        </div>

        <div className="servicios-layout">
          <div className="servicios-tabs">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                className={`tab-btn ${active === tab.id ? 'active' : ''}`}
                onClick={() => setActive(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="servicios-panels">
            {current.items.map((item, i) => (
              <div key={i} className="servicio-item">
                <h3 className="servicio-title">{item.title}</h3>
                <p className="servicio-desc">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="servicios-image">
            <img src="/images/feature-mockup.png" alt="Laptop" />
          </div>
        </div>
      </div>

      <style>{`
        .servicios {
          background: var(--white);
        }
        .servicios-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          align-items: start;
        }
        .servicios-tabs {
          display: flex;
          gap: 32px;
          border-bottom: 2px solid var(--light-gray);
          padding-bottom: 4px;
          grid-column: 1 / -1;
        }
        .tab-btn {
          background: none;
          border: none;
          padding: 8px 0;
          font-size: 16px;
          font-weight: 500;
          color: var(--gray);
          cursor: pointer;
          position: relative;
          transition: var(--transition);
          font-family: var(--font);
        }
        .tab-btn::after {
          content: '';
          position: absolute;
          bottom: -6px;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--primary);
          border-radius: 2px;
          transform: scaleX(0);
          transition: var(--transition);
        }
        .tab-btn.active {
          color: var(--dark);
          font-weight: 600;
        }
        .tab-btn.active::after {
          transform: scaleX(1);
        }
        .tab-btn:hover {
          color: var(--dark);
        }
        .servicios-panels {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .servicio-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--dark);
          margin-bottom: 6px;
        }
        .servicio-desc {
          font-size: 14px;
          color: var(--gray);
          line-height: 1.7;
        }
        .servicios-image {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .servicios-image img {
          max-width: 100%;
        }

        @media (max-width: 768px) {
          .servicios-layout {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .servicios-tabs {
            gap: 20px;
            overflow-x: auto;
          }
          .tab-btn {
            font-size: 14px;
            white-space: nowrap;
          }
          .servicios-image {
            grid-row: 3;
          }
        }
      `}</style>
    </section>
  );
}

export default Servicios;
