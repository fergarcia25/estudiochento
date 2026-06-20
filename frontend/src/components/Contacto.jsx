import { useContactForm } from '../hooks/useContactForm';

function Contacto() {
  const { form, status, message, handleChange, handleSubmit } = useContactForm();

  return (
    <section id="contacto" className="section contacto">
      <div className="container">
        <div className="contacto-wrapper">
          <div className="section-title">
            <h2>Escribinos</h2>
          </div>

          <form className="contacto-form" onSubmit={handleSubmit} noValidate>
            {message && (
              <div className={`msg msg-${status}`}>
                {message}
              </div>
            )}

            <div className="form-row">
              <input
                type="text"
                name="nombre"
                placeholder="Nombre"
                value={form.nombre}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="telefono"
                placeholder="Teléfono"
                value={form.telefono}
                onChange={handleChange}
              />
            </div>

            <textarea
              name="consulta"
              rows="6"
              placeholder="Envianos tu consulta"
              value={form.consulta}
              onChange={handleChange}
              required
            />

            <button type="submit" className="btn-submit" disabled={status === 'loading'}>
              {status === 'loading' ? 'Enviando...' : 'Enviar consulta'}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .contacto {
          background: var(--white);
          text-align: center;
        }
        .contacto-wrapper {
          max-width: 680px;
          margin: 0 auto;
        }
        .contacto-form {
          text-align: left;
        }
        .form-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 16px;
        }
        .contacto-form input,
        .contacto-form textarea {
          width: 100%;
          padding: 14px 0;
          border: none;
          border-bottom: 3px solid var(--light-gray);
          background: transparent;
          font-family: var(--font);
          font-size: 15px;
          color: var(--dark);
          outline: none;
          transition: var(--transition);
        }
        .contacto-form input:focus,
        .contacto-form textarea:focus {
          border-bottom-color: var(--dark);
        }
        .contacto-form input::placeholder,
        .contacto-form textarea::placeholder {
          color: #bbb;
        }
        .contacto-form textarea {
          margin-bottom: 24px;
          resize: vertical;
        }
        .btn-submit {
          display: block;
          width: 220px;
          margin: 0 auto;
          background: var(--dark);
          color: var(--white);
          border: none;
          padding: 14px 32px;
          border-radius: 50px;
          font-size: 15px;
          font-weight: 600;
          font-family: var(--font);
          cursor: pointer;
          transition: var(--transition);
        }
        .btn-submit:hover:not(:disabled) {
          background: var(--primary);
        }
        .btn-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .msg {
          padding: 12px 20px;
          border-radius: 12px;
          font-size: 14px;
          margin-bottom: 20px;
          text-align: center;
        }
        .msg-success {
          background: rgba(75, 188, 96, 0.12);
          color: var(--primary);
        }
        .msg-error {
          background: rgba(220, 53, 69, 0.1);
          color: #dc3545;
        }

        @media (max-width: 768px) {
          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
          .btn-submit {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}

export default Contacto;
