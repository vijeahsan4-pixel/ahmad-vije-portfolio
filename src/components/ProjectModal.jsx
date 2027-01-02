import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PROJECT_KEYS, PROJECTS } from '../data/portfolioData';

export default function ProjectModal({
  projectKey,
  lang,
  copy,
  onClose,
  onSelectProject,
}) {
  const [tab, setTab] = useState('overview');
  const project = projectKey ? PROJECTS[projectKey] : null;
  const currentIdx = projectKey ? PROJECT_KEYS.indexOf(projectKey) : -1;

  useEffect(() => {
    setTab('overview');
  }, [projectKey]);

  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') switchProject(-1);
      if (e.key === 'ArrowRight') switchProject(1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  });

  const switchProject = (dir) => {
    if (currentIdx === -1) return;
    const nextIdx = (currentIdx + dir + PROJECT_KEYS.length) % PROJECT_KEYS.length;
    onSelectProject(PROJECT_KEYS[nextIdx]);
  };

  const tabs = [
    { id: 'overview', label: copy.modal.tabOverview },
    { id: 'highlights', label: copy.modal.tabHighlights },
    { id: 'arch', label: copy.modal.tabArch },
  ];

  const text = project ? (lang === 'id' ? project.idCopy : project.en) : null;

  return (
    <AnimatePresence>
      {project && text && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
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
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.4 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 110) onClose();
            }}
            className="relative w-full max-w-2xl bg-surface border border-[#2E2E2E] rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[90dvh] flex flex-col"
          >
            {/* Mobile Sheet Handle */}
            <div className="sm:hidden py-2.5 bg-[#141414] shrink-0" aria-hidden="true">
              <div className="sheet-handle" />
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={copy.modal.close}
              className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-lg bg-[#121212]/90 border border-[#383838] text-white hover:bg-orange hover:border-orange flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-[#141414] border-b border-[#2E2E2E] shrink-0 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto block max-h-[240px] object-cover object-top"
              />
            </div>

            <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-orange">
                  {project.categoryLabel} · {project.subtitle}
                </span>
                <h3
                  id="modal-project-title"
                  className="mt-1 text-white text-2xl font-bold leading-tight"
                >
                  {project.title}
                </h3>
              </div>

              {/* Interactive Tabs */}
              <div className="flex items-center gap-6 border-b border-[#2A2A2A]">
                {tabs.map((t) => {
                  const active = tab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id)}
                      className={`relative pb-2.5 text-sm font-bold transition-colors cursor-pointer ${
                        active ? 'text-orange' : 'text-textMuted hover:text-white'
                      }`}
                    >
                      {t.label}
                      {active && (
                        <motion.span
                          layoutId="modalTabUnderline"
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-orange"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${project.key}-${tab}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="min-h-[110px]"
                >
                  {tab === 'overview' && (
                    <div className="space-y-4">
                      <p className="text-textSecondary text-sm sm:text-[15px] leading-relaxed">
                        {text.summary}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span key={tech} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {tab === 'highlights' && (
                    <ul className="space-y-2.5 text-sm text-textSecondary leading-relaxed">
                      {text.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {tab === 'arch' && (
                    <ul className="space-y-2.5 text-sm text-textSecondary font-mono leading-relaxed">
                      {text.architecture.map((line, i) => (
                        <li
                          key={i}
                          className="p-2.5 rounded-lg bg-[#141414] border border-[#282828]"
                        >
                          {line}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Footer Controls */}
              <div className="pt-4 border-t border-[#2E2E2E] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => switchProject(-1)}
                    aria-label={copy.modal.prev}
                    className="w-9 h-9 rounded-lg bg-[#242424] border border-[#353535] text-textPrimary hover:bg-orange hover:border-orange hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-bold text-textMuted px-1.5 min-w-[40px] text-center">
                    {currentIdx + 1} / {PROJECT_KEYS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => switchProject(1)}
                    aria-label={copy.modal.next}
                    className="w-9 h-9 rounded-lg bg-[#242424] border border-[#353535] text-textPrimary hover:bg-orange hover:border-orange hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="btn-orange btn-orange-sm"
                  >
                    {copy.btn.hireMe}
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-3 py-2 text-sm font-bold text-textSecondary hover:text-white cursor-pointer"
                  >
                    {copy.modal.close}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
