import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import { EXPERIENCE, PROFILE, PROJECTS, PROJECT_KEYS, TECH_STACK } from '../data/portfolioData';

export default function CvModal({ open, lang, copy, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="cv-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[75] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="modal-panel relative w-full max-w-3xl bg-surface border border-[#2E2E2E] rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[90dvh] flex flex-col"
          >
            <div className="cv-no-print sm:hidden pt-2.5 pb-1 bg-[#161616] shrink-0" aria-hidden="true">
              <div className="sheet-handle" />
            </div>

            <div className="cv-no-print px-6 py-4 bg-[#161616] border-b border-[#2E2E2E] flex items-center justify-between gap-4">
              <h3 id="cv-modal-title" className="text-white text-base sm:text-lg font-bold">
                {copy.cv.title}
              </h3>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-orange btn-orange-sm"
                >
                  <Printer className="w-4 h-4" />
                  <span>{copy.cv.print}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="w-9 h-9 rounded-lg bg-[#222] text-white hover:bg-orange flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div id="cv-printable" className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm">
              <div className="pb-5 border-b border-[#2E2E2E]">
                <h2 className="text-white text-2xl font-black">{PROFILE.name}</h2>
                <p className="text-orange font-bold mt-0.5">{PROFILE.role}</p>
                <p className="text-textSecondary mt-2">
                  {PROFILE.location} · {PROFILE.email} · {PROFILE.currentProperty}
                </p>
              </div>

              <div>
                <h4 className="text-orange text-xs font-bold uppercase tracking-wider mb-2">
                  Summary
                </h4>
                <p className="text-textSecondary leading-relaxed">{copy.about.intro2}</p>
              </div>

              <div>
                <h4 className="text-orange text-xs font-bold uppercase tracking-wider mb-3">
                  {copy.about.careerTitle}
                </h4>
                <div className="space-y-4">
                  {EXPERIENCE.map((exp) => {
                    const text = lang === 'id' ? exp.idCopy : exp.en;
                    return (
                      <div key={exp.id}>
                        <div className="flex flex-wrap justify-between gap-2">
                          <strong className="text-white">{exp.title}</strong>
                          <span className="text-textMuted text-xs font-bold">{text.date}</span>
                        </div>
                        <p className="text-textMuted text-xs">{text.meta}</p>
                        <ul className="mt-2 space-y-1 text-textSecondary list-disc list-inside">
                          {text.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h4 className="text-orange text-xs font-bold uppercase tracking-wider mb-2">
                  Key Projects
                </h4>
                <ul className="space-y-1.5 text-textSecondary list-disc list-inside">
                  {PROJECT_KEYS.map((key) => {
                    const p = PROJECTS[key];
                    return (
                      <li key={key}>
                        <strong className="text-white">{p.title}:</strong> {p.stack.join(', ')}.
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <h4 className="text-orange text-xs font-bold uppercase tracking-wider mb-2">
                  Core Skills
                </h4>
                <p className="text-textSecondary leading-relaxed">
                  {TECH_STACK.map((s) => s.name).join(' · ')}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
