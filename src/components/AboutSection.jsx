import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EXPERIENCE, PROFILE, SKILL_GAUGES, TECH_STACK } from '../data/portfolioData';
import { InstagramIcon, LinkedinIcon } from './SocialIcons';

const STACK_CATEGORIES = ['All', 'Networking', 'Hospitality', 'Servers', 'Web Dev'];
const RING_CIRCUMFERENCE = 289.03;

function SkillGauge({ skill, index }) {
  const offset = RING_CIRCUMFERENCE * (1 - skill.percent / 100);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="shrink-0 w-[132px] snap-center sm:w-auto flex flex-col items-center group"
    >
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
        <svg
          className="w-full h-full -rotate-90 transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(253,111,0,0.45)]"
          viewBox="0 0 110 110"
        >
          <circle cx="55" cy="55" r="46" fill="none" stroke="#2A2A2A" strokeWidth="9" />
          <motion.circle
            cx="55"
            cy="55"
            r="46"
            fill="none"
            stroke="#FD6F00"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            initial={{ strokeDashoffset: RING_CIRCUMFERENCE }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.15, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <span className="absolute text-orange text-lg sm:text-xl font-black">
          {skill.percent}%
        </span>
      </div>
      <p className="mt-2.5 sm:mt-3 text-white font-bold text-[13.5px] sm:text-[15px] leading-snug">
        {skill.label}
      </p>
      <p className="text-textMuted text-[11px] sm:text-xs mt-0.5">{skill.sub}</p>
    </motion.div>
  );
}

export default function AboutSection({ lang, copy }) {
  const [stackFilter, setStackFilter] = useState('All');

  const visibleStack = useMemo(() => {
    if (stackFilter === 'All') return TECH_STACK;
    return TECH_STACK.filter((item) => item.category === stackFilter);
  }, [stackFilter]);

  const handleSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
    e.currentTarget.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  return (
    <section id="about" className="py-14 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-white text-3xl sm:text-[40px] font-bold tracking-tight">
            {copy.about.title}
          </h2>
          <p className="mt-3 text-textMuted text-base sm:text-[18px]">{copy.about.subtitle}</p>
        </motion.div>

        {/* Portrait + Bio */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center pt-10 lg:pt-6"
          >
            <div className="about-portrait-stage">
              <div className="hero-circle-bg" aria-hidden="true" />
              <div className="hero-portrait-mask">
                <img src={PROFILE.portrait} alt={PROFILE.name} />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-5 text-textSecondary text-[15.5px] sm:text-[17px] leading-[1.85]"
          >
            <p className="text-textPrimary text-lg sm:text-[20px] leading-relaxed">
              {copy.about.intro1Prefix}
              <strong className="text-orange font-bold">{PROFILE.name}</strong>
              {copy.about.intro1Mid}
              <strong className="text-white">{PROFILE.currentProperty}</strong>
              {copy.about.intro1Suffix}
            </p>
            <p>{copy.about.intro2}</p>
            <p>{copy.about.intro3}</p>

            <div className="pt-3 grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
              <motion.a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className="btn-outline-grey min-h-[46px] !px-5 hover:!border-orange hover:!text-orange"
              >
                <InstagramIcon className="w-[18px] h-[18px] shrink-0" />
                <span>Instagram</span>
              </motion.a>
              <motion.a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className="btn-outline-grey min-h-[46px] !px-5 hover:!border-orange hover:!text-orange"
              >
                <LinkedinIcon className="w-[18px] h-[18px] shrink-0" />
                <span>LinkedIn</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Circular Orange Skill Gauges */}
        <div className="mobile-snap-row mt-14 sm:mt-20 flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:gap-8 text-center">
          {SKILL_GAUGES.map((skill, idx) => (
            <SkillGauge key={skill.id} skill={skill} index={idx} />
          ))}
        </div>

        {/* Interactive Filterable Tech Stack */}
        <div className="mt-16 text-center">
          <h3 className="text-white text-xl sm:text-2xl font-bold">{copy.about.stackTitle}</h3>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {STACK_CATEGORIES.map((cat) => {
              const active = stackFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setStackFilter(cat)}
                  className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-textSecondary hover:text-white bg-surface border border-[#2C2C2C]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="stackFilterPill"
                      className="absolute inset-0 rounded-full bg-orange -z-10"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{cat === 'All' ? copy.about.all : cat}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="mt-6 flex flex-wrap items-center justify-center gap-2.5 max-w-3xl mx-auto"
          >
            <AnimatePresence mode="popLayout">
              {visibleStack.map((item) => (
                <motion.span
                  key={item.name}
                  layout
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{ duration: 0.22 }}
                  className="px-3.5 py-1.5 rounded-lg bg-surface border border-[#2F2F2F] hover:border-orange/60 text-xs sm:text-sm font-semibold text-textPrimary transition-colors"
                >
                  {item.name}
                </motion.span>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Work Experience Cards */}
        <div className="mt-16">
          <h3 className="text-white text-2xl sm:text-3xl font-bold text-center mb-8">
            {copy.about.careerTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPERIENCE.map((exp, idx) => {
              const text = lang === 'id' ? exp.idCopy : exp.en;
              return (
                <motion.article
                  key={exp.id}
                  onPointerMove={handleSpotlight}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="surface-card spotlight-card p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h4 className="text-white text-lg sm:text-xl font-bold">{exp.title}</h4>
                      <p className="mt-1 text-textMuted text-sm font-semibold">{text.meta}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        exp.current
                          ? 'bg-orange/15 text-orange border border-orange/35'
                          : 'bg-[#262626] text-textSecondary border border-[#383838]'
                      }`}
                    >
                      {text.date}
                    </span>
                  </div>
                  <ul className="mt-5 space-y-2.5 text-textSecondary text-[14.5px] leading-relaxed">
                    {text.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                            exp.current ? 'bg-orange' : 'bg-textSecondary'
                          }`}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
