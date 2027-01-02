import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { PROJECT_KEYS, PROJECTS } from '../data/portfolioData';

export default function PortfolioSection({ lang, copy, onOpenProject }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filterOptions = [
    { id: 'all', label: copy.portfolio.all },
    { id: 'web-apps', label: copy.portfolio.web },
    { id: 'infrastructure', label: copy.portfolio.infra },
  ];

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECT_KEYS.map((key) => PROJECTS[key]).filter((p) => {
      const catMatch = filter === 'all' || p.category === filter;
      if (!catMatch) return false;
      if (!q) return true;
      const copyObj = lang === 'id' ? p.idCopy : p.en;
      const haystack = `${p.title} ${p.categoryLabel} ${p.stack.join(' ')} ${copyObj.summary}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, query, lang]);

  const handleSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
    e.currentTarget.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  return (
    <section id="portfolio" className="py-14 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-white text-3xl sm:text-[40px] font-bold tracking-tight">
            {copy.portfolio.title}
          </h2>
          <p className="mt-3 text-textMuted text-base sm:text-[18px]">{copy.portfolio.sub}</p>
        </motion.div>

        {/* Controls: Category Pills + Live Search */}
        <div className="mt-9 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            className="grid grid-cols-3 sm:inline-flex gap-2 p-1 rounded-xl bg-surface border border-[#2A2A2A]"
            role="group"
            aria-label="Filter projects"
          >
            {filterOptions.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilter(opt.id)}
                  className={`relative px-3 sm:px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-textSecondary hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolioFilterPill"
                      className="absolute inset-0 rounded-lg bg-orange"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-textMuted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.portfolio.searchPlaceholder}
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-surface border border-[#2A2A2A] text-textPrimary placeholder:text-textMuted text-[16px] sm:text-sm focus:outline-none focus:border-orange transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-textMuted hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Animated Project Grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => {
              const copyObj = lang === 'id' ? proj.idCopy : proj.en;
              return (
                <motion.article
                  key={proj.key}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 10 }}
                  transition={{ duration: 0.28 }}
                  whileHover={{ y: -4 }}
                  onPointerMove={handleSpotlight}
                  className="project-card spotlight-card flex flex-col group"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProject(proj.key)}
                    className="block w-full overflow-hidden bg-[#141414] border-b border-[#2A2A2A] cursor-pointer text-left"
                  >
                    <img
                      src={proj.image}
                      alt={`${proj.title} preview`}
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-bold">
                        <span className="text-orange uppercase tracking-wider">
                          {proj.categoryLabel}
                        </span>
                        <span className="text-textMuted">{proj.subtitle}</span>
                      </div>
                      <h3 className="mt-2.5 text-white text-xl font-bold leading-snug">
                        {proj.title}
                      </h3>
                      <p className="mt-2.5 text-textSecondary text-sm leading-relaxed">
                        {copyObj.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {proj.stack.map((tech) => (
                          <span key={tech} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#2A2A2A]">
                      <button
                        type="button"
                        onClick={() => onOpenProject(proj.key)}
                        className="inline-flex items-center gap-2 text-sm font-bold text-orange hover:text-white transition-colors cursor-pointer"
                      >
                        <span>{copy.portfolio.viewDetail}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="mt-10 p-10 rounded-2xl bg-surface border border-[#2A2A2A] text-center space-y-3">
            <p className="text-textSecondary text-sm">{copy.portfolio.empty}</p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setQuery('');
              }}
              className="btn-orange btn-orange-sm"
            >
              {copy.portfolio.reset}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
