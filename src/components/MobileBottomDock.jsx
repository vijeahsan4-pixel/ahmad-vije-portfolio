import React from 'react';
import { motion } from 'framer-motion';
import { FolderOpen, Home, LayoutGrid, Mail, User } from 'lucide-react';

export default function MobileBottomDock({ activeSection, copy }) {
  const items = [
    { id: 'home', label: copy.nav.homeShort, Icon: Home },
    { id: 'services', label: copy.nav.servicesShort, Icon: LayoutGrid },
    { id: 'about', label: copy.nav.aboutShort, Icon: User },
    { id: 'portfolio', label: copy.nav.portfolioShort, Icon: FolderOpen },
    { id: 'contact', label: copy.nav.contactShort, Icon: Mail },
  ];

  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="lg:hidden fixed left-3 right-3 z-[55] grid grid-cols-5 items-center p-1 rounded-[18px] bg-[#161616]/92 backdrop-blur-xl border border-white/[0.08] shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
      style={{ bottom: 'max(0.65rem, env(safe-area-inset-bottom))' }}
    >
      {items.map(({ id, label, Icon }) => {
        const active = activeSection === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => jumpTo(id)}
            className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[54px] rounded-xl text-[10.5px] font-bold transition-colors active:scale-95 ${
              active ? 'text-orange bg-orange/[0.08]' : 'text-textSecondary'
            }`}
          >
            {active && (
              <motion.span
                layoutId="mobileDockIndicator"
                className="absolute top-1 w-4 h-[2.5px] rounded-full bg-orange"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <Icon className="w-[19px] h-[19px]" strokeWidth={1.9} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
