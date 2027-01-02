import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Monitor,
  Presentation,
  Server,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const ICONS = {
  Wifi,
  Monitor,
  Server,
  Code2,
  Presentation,
  ShieldCheck,
};

export default function ServicesSection({ lang, copy, onSelectService }) {
  const handleSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
    e.currentTarget.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  return (
    <section id="services" className="py-14 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-white text-3xl sm:text-[40px] font-bold tracking-tight">
            {copy.services.title}
          </h2>
          <p className="mt-3 text-textMuted text-base sm:text-[18px] leading-relaxed">
            {copy.services.sub}
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {SERVICES.map((svc, idx) => {
            const Icon = ICONS[svc.iconName] || Wifi;
            const text = lang === 'id' ? svc.idCopy : svc.en;
            return (
              <motion.button
                key={svc.id}
                type="button"
                onClick={() => onSelectService(svc.topic)}
                onPointerMove={handleSpotlight}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.975 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
                className="group surface-card spotlight-card p-5 sm:p-8 flex items-start gap-4 text-left sm:flex-col sm:items-center sm:text-center cursor-pointer"
              >
                <div className="shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-orange/10 sm:bg-transparent flex items-center justify-center text-orange transition-transform duration-300 group-hover:scale-110">
                  <Icon className="w-6 h-6 sm:w-11 sm:h-11" strokeWidth={1.6} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="sm:mt-2 text-orange text-[17px] sm:text-xl font-bold leading-snug">
                    {text.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-3 text-textSecondary text-[14px] sm:text-[15px] leading-relaxed">
                    {text.desc}
                  </p>
                  <span className="inline-block mt-3 text-xs font-bold text-orange opacity-90 lg:opacity-0 lg:translate-y-1.5 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-200">
                    {copy.services.inquire}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
