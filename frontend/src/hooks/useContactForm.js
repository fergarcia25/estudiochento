import { useState } from 'react';
import { sendContact } from '../services/api';

const INITIAL = { nombre: '', email: '', telefono: '', consulta: '' };

export function useContactForm() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nombre || !form.email || !form.consulta) {
      setStatus('error');
      setMessage('Por favor, completá tus datos correctamente.');
      return;
    }
    setStatus('loading');
    setMessage('');
    try {
      await sendContact(form);
      setStatus('success');
      setMessage('Enviado! En breve nos pondremos en contacto. Muchas gracias.');
      setForm(INITIAL);
    } catch (err) {
      setStatus('error');
      setMessage(err.message);
    }
  };

  return { form, status, message, handleChange, handleSubmit };
}
