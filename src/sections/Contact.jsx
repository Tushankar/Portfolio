import emailjs from '@emailjs/browser';
import { useRef, useState } from 'react';
import useAlert from '../hooks/useAlert.js';
import Alert from '../components/Alert.jsx';

const MAX = { name: 100, email: 254, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SEND_COOLDOWN_MS = 60_000;
const LAST_SENT_KEY = 'contact_last_sent';

// Storage can throw (private mode, blocked site data); the form must still work.
const safeStorage = {
  get: (k) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* ignore */
    }
  },
};

const Contact = () => {
  const formRef = useRef();
  const { alert, showAlert, hideAlert } = useAlert();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = ({ target: { name, value } }) => {
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;

    // Bots fill every field; humans never see the honeypot. Pretend success.
    if (formRef.current?.elements.namedItem('company')?.value) {
      setForm({ name: '', email: '', message: '' });
      return;
    }

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !EMAIL_RE.test(email) || message.length < 2) {
      showAlert({ show: true, text: 'Please fill in a valid name, email and message.', type: 'danger' });
      return;
    }

    const lastSent = Number(safeStorage.get(LAST_SENT_KEY)) || 0;
    const waitMs = lastSent + SEND_COOLDOWN_MS - Date.now();
    if (waitMs > 0) {
      showAlert({
        show: true,
        text: `Please wait ${Math.ceil(waitMs / 1000)}s before sending another message.`,
        type: 'danger',
      });
      return;
    }

    setLoading(true);

    emailjs
      .send(
        'service_0hckcdm', // Service ID
        'template_agqmite', // Template ID
        {
          from_name: name.slice(0, MAX.name),
          to_name: 'Tushankar Saha',
          from_email: email.slice(0, MAX.email),
          to_email: 'sahatushankar234@gmail.com',
          message: message.slice(0, MAX.message),
        },
        'bIAlnaecIPUE3CrGF' // Public Key (public by design; lock it down in the EmailJS dashboard)
      )
      .then(
        () => {
          safeStorage.set(LAST_SENT_KEY, String(Date.now()));
          setLoading(false);
          showAlert({
            show: true,
            text: 'Thank you for your message 😃',
            type: 'success',
          });

          setTimeout(() => {
            hideAlert(false);
            setForm({ name: '', email: '', message: '' });
          }, 3000);
        },
        (error) => {
          setLoading(false);
          console.error(error);
          showAlert({
            show: true,
            text: "I didn't receive your message 😢",
            type: 'danger',
          });
        }
      );
  };

  return (
    <section className="c-space my-20" id="contact">
      {alert.show && <Alert {...alert} />}

      <div className="relative min-h-screen flex items-center justify-center flex-col">
        <img src="/assets/terminal.png" alt="terminal-bg" className="absolute inset-0 min-h-screen" />

        <div className="contact-container">
          <h3 className="head-text">Let's talk</h3>
          <p className="text-lg text-white-600 mt-3">
            Whether you’re looking to build a new website, improve your existing platform, or bring a unique project to
            life, I’m here to help.
          </p>

          <form ref={formRef} onSubmit={handleSubmit} className="mt-12 flex flex-col space-y-7">
            <label className="space-y-3">
              <span className="field-label">Full Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                maxLength={MAX.name}
                autoComplete="name"
                className="field-input"
                placeholder="ex., John Doe"
              />
            </label>

            {/* Honeypot: hidden from people and screen readers, filled by bots */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
            />

            <label className="space-y-3">
              <span className="field-label">Email address</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                maxLength={MAX.email}
                autoComplete="email"
                className="field-input"
                placeholder="ex., johndoe@gmail.com"
              />
            </label>

            <label className="space-y-3">
              <span className="field-label">Your message</span>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                maxLength={MAX.message}
                rows={5}
                className="field-input"
                placeholder="Share your thoughts or inquiries..."
              />
            </label>

            <button className="field-btn" type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
              <img src="/assets/arrow-up.png" alt="arrow-up" className="field-btn_arrow" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;