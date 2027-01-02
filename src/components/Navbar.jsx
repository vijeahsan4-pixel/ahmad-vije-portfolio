import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Navbar({
  activeSection,
  lang,
  setLang,
  copy,
  onOpenCmd,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'home', label: copy.nav.home },
    { id: 'services', label: copy.nav.services },
    { id: 'about', label: copy.nav.about },
    { id: 'portfolio', label: copy.nav.portfolio },
    { id: 'contact', label: copy.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const jumpTo = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-obsidian/95 backdrop-blur-md border-b border-white/[0.06]'
          : 'bg-obsidian/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-5 sm:px-10 h-16 sm:h-20 flex items-center justify-between gap-4"
        aria-label="Main Navigation"
      >
        <button
          type="button"
          onClick={() => jumpTo('home')}
          className="logo-gradient text-[26px] font-black tracking-wide leading-none shrink-0 cursor-pointer"
        >
          {PROFILE.brand}
        </button>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-9">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="relative py-1">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo(item.id);
                  }}
                  className={`text-[15.5px] font-medium transition-colors whitespace-nowrap ${
                    isActive ? 'text-orange' : 'text-textSecondary hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="navActiveUnderline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-orange"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-3.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCmd}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border border-[#2E2E2E] text-textSecondary hover:text-white hover:border-orange/60 transition-colors text-xs font-bold cursor-pointer"
            aria-label={copy.btn.search}
          >
            <Search className="w-3.5 h-3.5 text-orange" />
            <span>{copy.btn.search}</span>
            <kbd className="ml-1 px-1.5 py-0.5 rounded bg-[#121212] text-[10px] text-textMuted border border-[#323232]">
              Ctrl K
            </kbd>
          </button>

          <div className="inline-flex items-center gap-1 text-xs font-bold tracking-wider" role="group" aria-label="Language switcher">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-1 py-0.5 cursor-pointer transition-colors ${
                lang === 'en' ? 'text-orange' : 'text-textMuted hover:text-white'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <span className="text-[#4B4B4B]">/</span>
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`px-1 py-0.5 cursor-pointer transition-colors ${
                lang === 'id' ? 'text-orange' : 'text-textMuted hover:text-white'
              }`}
              aria-pressed={lang === 'id'}
            >
              ID
            </button>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              jumpTo('contact');
            }}
            className="btn-orange btn-orange-sm"
          >
            {copy.btn.hireMe}
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="lg:hidden flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCmd}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface border border-[#2E2E2E] text-textSecondary hover:text-orange transition-colors"
            aria-label={copy.btn.search}
          >
            <Search className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center gap-1 text-xs font-bold tracking-wider" role="group" aria-label="Language switcher">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-1 py-0.5 ${lang === 'en' ? 'text-orange' : 'text-textMuted'}`}
            >
              EN
            </button>
            <span className="text-[#4B4B4B]">/</span>
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`px-1 py-0.5 ${lang === 'id' ? 'text-orange' : 'text-textMuted'}`}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 text-textPrimary"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden fixed top-16 sm:top-20 inset-x-0 bottom-0 z-[65] bg-[#161616] border-t border-[#2E2E2E] overflow-y-auto px-6 py-8 flex flex-col justify-between gap-8"
          >
            <ul className="divide-y divide-[#282828] border-b border-[#282828]">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => jumpTo(item.id)}
                    className={`w-full text-left py-4 text-2xl font-bold transition-colors ${
                      activeSection === item.id ? 'text-orange' : 'text-textPrimary hover:text-orange'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="space-y-4 pb-6">
              <button
                type="button"
                onClick={() => jumpTo('contact')}
                className="btn-orange w-full min-h-[48px]"
              >
                {copy.btn.hireMe}
              </button>
              <p className="text-center text-sm text-textSecondary">{PROFILE.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
