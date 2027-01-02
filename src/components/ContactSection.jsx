import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Loader2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const QUICK_TOPICS = [
  { value: 'IT Infrastructure', label: 'IT Infrastructure' },
  { value: 'Hospitality PMS & POS', label: 'PMS / POS' },
  { value: 'Linux & Mail Server', label: 'Linux & Mail Server' },
  { value: 'Internal Web Tools', label: 'Internal Web Tool' },
];

export default function ContactSection({
  copy,
  selectedService,
  onClearSelectedService,
  onCopyEmail,
  onToast,
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [fallback, setFallback] = useState(null);

  useEffect(() => {
    if (selectedService) {
      setSubject(selectedService);
      onClearSelectedService?.();
    }
  }, [selectedService, onClearSelectedService]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFallback(null);

    const n = name.trim();
    const em = email.trim();
    const msg = message.trim();
    const subj = subject.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (n.length < 2 || !em || msg.length < 5) {
      setError(copy.toast.fillAll);
      return;
    }

    if (!emailRegex.test(em)) {
      setError(copy.toast.invalidEmail);
      return;
    }

    const finalSubject = subj ? `${subj} — ${n}` : `Portfolio Inquiry from ${n}`;
    const bodyText = `Hello Ahmad Vije,\n\nName: ${n}\nEmail: ${em}\n${
      subj ? `Subject: ${subj}\n` : ''
    }\nMessage:\n${msg}`;
    const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyText)}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyText)}`;

    if (window.location.protocol === 'file:') {
      setFallback({ gmailHref, mailtoHref });
      onToast(copy.toast.fallback);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: n,
          email: em,
          subject: finalSubject,
          message: msg,
          _replyto: em,
          _subject: finalSubject,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === 'true' || data.success === true)) {
        setSent(true);
        onToast(copy.toast.sent);
      } else {
        setFallback({ gmailHref, mailtoHref });
        onToast(copy.toast.fallback);
      }
    } catch {
      setFallback({ gmailHref, mailtoHref });
      onToast(copy.toast.fallback);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <h2 className="text-white text-3xl sm:text-[40px] font-bold tracking-tight">
            {copy.contact.title}
          </h2>
          <p className="mt-3 text-textMuted text-base sm:text-[18px]">{copy.contact.sub}</p>
        </motion.div>

        {/* Direct Email Quick Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-bold text-textPrimary hover:text-orange transition-colors"
          >
            {PROFILE.email}
          </a>
          <button
            type="button"
            onClick={onCopyEmail}
            className="px-3 py-1 rounded-md bg-surface border border-[#343434] text-xs font-bold text-orange hover:border-orange transition-colors cursor-pointer"
          >
            {copy.contact.copy}
          </button>
          <a
            href={PROFILE.gmailCompose}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 rounded-md bg-surface border border-[#343434] text-xs font-bold text-textSecondary hover:text-white hover:border-[#555] transition-colors"
          >
            Gmail ↗
          </a>
        </div>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-10 p-10 rounded-2xl bg-surface border border-[#2E2E2E] text-center space-y-4"
          >
            <div className="w-12 h-12 rounded-full bg-orange/15 border border-orange/40 text-orange mx-auto flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="text-white text-2xl font-bold">{copy.contact.successTitle}</h3>
            <p className="text-textSecondary text-sm max-w-md mx-auto leading-relaxed">
              {copy.contact.successDesc}
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setName('');
                setEmail('');
                setSubject('');
                setMessage('');
              }}
              className="btn-outline-grey !py-2.5 !px-6 !text-sm"
            >
              {copy.contact.sendAnother}
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={copy.contact.phName}
                className="dark-input"
                autoComplete="name"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={copy.contact.phEmail}
                className="dark-input"
                autoComplete="email"
              />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-textMuted mb-2.5 text-center sm:text-left">
                {copy.contact.quickSelect}
              </p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                {QUICK_TOPICS.map((t) => {
                  const active = subject.trim().toLowerCase() === t.value.toLowerCase();
                  return (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => setSubject(active ? '' : t.value)}
                      className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                        active
                          ? 'bg-orange/15 border-orange text-orange'
                          : 'bg-surface border-[#303030] text-textSecondary hover:border-orange hover:text-white'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={copy.contact.phSubject}
              className="dark-input"
            />

            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={copy.contact.phMessage}
              className="dark-input resize-y"
            />

            {error && (
              <p
                role="alert"
                className="text-sm font-semibold text-[#F87171] bg-[#E05252]/10 border border-[#E05252]/35 rounded-lg px-4 py-3"
              >
                {error}
              </p>
            )}

            {fallback && (
              <div className="p-4 rounded-lg bg-surface border border-[#363636] space-y-3">
                <p className="text-sm text-textSecondary">{copy.contact.fallbackHint}</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={fallback.gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-orange btn-orange-sm"
                  >
                    {copy.contact.openGmail}
                  </a>
                  <a
                    href={fallback.mailtoHref}
                    className="btn-outline-grey !py-2 !px-4 !text-sm"
                  >
                    {copy.contact.openMailApp}
                  </a>
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-textMuted text-center sm:text-left">
                {copy.contact.notePrefix}
                <strong className="text-textSecondary">{PROFILE.email}</strong>
              </p>
              <motion.button
                type="submit"
                disabled={loading}
                whileTap={{ scale: 0.97 }}
                className="btn-outline-grey min-h-[48px] !px-10 !border-orange !text-white hover:!bg-orange w-full sm:w-auto"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{loading ? copy.contact.sending : copy.contact.send}</span>
              </motion.button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
