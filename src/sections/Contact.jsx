import emailjs from '@emailjs/browser';
import { useRef, useState } from 'react';
import useAlert from '../hooks/useAlert.js';
import Alert from '../components/Alert.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { RESUME_URL } from '../constants/index.js';
import { Check, Copy, Send } from 'lucide-react';

const EMAIL = 'sahatushankar234@gmail.com';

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
  const [copied, setCopied] = useState(false);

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
            text: 'Thanks — your message is on its way. I’ll reply soon.',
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
            text: "Something went wrong sending your message. Please email me directly.",
            type: 'danger',
          });
        }
      );
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="contact" className="section">
      {alert.show && <Alert {...alert} />}

      <div className="page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader eyebrow="Contact" title="Let's build something">
            Have a role, a product or an idea you want to ship? Send a message — I usually reply within a day.
          </SectionHeader>

          <div className="mt-10 space-y-6">
            <div>
              <p className="eyebrow">Email</p>
              <div className="mt-2 flex items-center gap-3">
                <a href={`mailto:${EMAIL}`} className="text-lg font-medium text-white hover:underline underline-offset-4">
                  {EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-white/[0.05] hover:text-white"
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>
            <div>
              <p className="eyebrow">Location</p>
              <p className="mt-2 text-zinc-300">New Town, Kolkata, India · IST (UTC+5:30)</p>
            </div>
            <div>
              <p className="eyebrow">Elsewhere</p>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <a href="https://github.com/Tushankar" target="_blank" rel="noopener noreferrer" className="link-quiet">GitHub</a>
                <a href="https://www.linkedin.com/in/tushankar-saha-5674a3254" target="_blank" rel="noopener noreferrer" className="link-quiet">LinkedIn</a>
                <button type="button" onClick={() => window.open(RESUME_URL, '_blank', 'noopener,noreferrer')} className="link-quiet">Resume</button>
              </div>
            </div>
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl bg-[url('/assets/terminal.webp')] bg-[length:100%_100%] bg-no-repeat px-6 pb-8 pt-14 sm:px-10 sm:pb-10 sm:pt-16 lg:col-span-7"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="form-label">Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                maxLength={MAX.name}
                autoComplete="name"
                className="form-input"
                placeholder="Your name"
              />
            </label>

            <label className="block">
              <span className="form-label">Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                maxLength={MAX.email}
                autoComplete="email"
                className="form-input"
                placeholder="you@company.com"
              />
            </label>
          </div>

          {/* Honeypot: hidden from people and screen readers, filled by bots */}
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
          />

          <label className="block">
            <span className="form-label">Message</span>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              maxLength={MAX.message}
              rows={6}
              className="form-input resize-y"
              placeholder="Tell me about the role or project…"
            />
          </label>

          <button className="btn-primary w-full sm:w-auto" type="submit" disabled={loading}>
            {loading ? 'Sending…' : 'Send message'}
            {!loading && <Send size={15} />}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;