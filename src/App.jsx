import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PROFILE, UI_COPY } from './data/portfolioData';
import AppleHelloIntro from './components/AppleHelloIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import OpsTerminal from './components/OpsTerminal';
import AboutSection from './components/AboutSection';
import PortfolioSection from './components/PortfolioSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import CommandPalette from './components/CommandPalette';
import MobileBottomDock from './components/MobileBottomDock';
import ScrollChrome from './components/ScrollChrome';

const LANG_KEY = 'vije_lang';

export default function App() {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'id' ? 'id' : 'en';
    } catch {
      return 'en';
    }
  });

  const [introOpen, setIntroOpen] = useState(true);
  const [introDone, setIntroDone] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedService, setSelectedService] = useState('');
  const [activeProjectKey, setActiveProjectKey] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);

  const copy = UI_COPY[lang] || UI_COPY.en;

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2600);
  }, []);

  const setLang = useCallback(
    (next) => {
      const normalized = next === 'id' ? 'id' : 'en';
      setLangState(normalized);
      document.documentElement.setAttribute('lang', normalized);
      try {
        localStorage.setItem(LANG_KEY, normalized);
      } catch {
        // Ignore storage errors
      }
      showToast(UI_COPY[normalized].toast.langChanged);
    },
    [showToast]
  );

  const handleIntroDone = useCallback(() => {
    setIntroOpen(false);
    setIntroDone(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroDone(false);
    setIntroOpen(true);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    showToast(copy.toast.copied);
  }, [copy.toast.copied, showToast]);

  const handleSelectService = useCallback(
    (topic) => {
      setSelectedService(topic);
      showToast(`${copy.toast.serviceSelected} ${topic}`);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        document.getElementById('contact-name')?.focus({ preventScroll: true });
      }, 550);
    },
    [copy.toast.serviceSelected, showToast]
  );

  const handleJumpSection = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Scroll spy for navbar underline & mobile bottom dock
  useEffect(() => {
    const ids = ['home', 'services', 'about', 'portfolio', 'contact'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || !('IntersectionObserver' in window)) return undefined;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    els.forEach((el) => spy.observe(el));
    return () => spy.disconnect();
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-obsidian text-textPrimary overflow-x-hidden">
        <AppleHelloIntro
          open={introOpen}
          onDone={handleIntroDone}
          tapHint={copy.hero.tapToSkip}
        />

        <Navbar
          activeSection={activeSection}
          lang={lang}
          setLang={setLang}
          copy={copy}
          onOpenCmd={() => setCmdOpen(true)}
        />

        <main className="flex-1">
          <Hero
            copy={copy}
            introDone={introDone}
          />

          <ServicesSection
            lang={lang}
            copy={copy}
            onSelectService={handleSelectService}
          />

          <OpsTerminal copy={copy} />

          <AboutSection
            lang={lang}
            copy={copy}
          />

          <PortfolioSection
            lang={lang}
            copy={copy}
            onOpenProject={(key) => setActiveProjectKey(key)}
          />

          <ContactSection
            copy={copy}
            selectedService={selectedService}
            onClearSelectedService={() => setSelectedService('')}
            onCopyEmail={handleCopyEmail}
            onToast={showToast}
          />
        </main>

        <Footer copy={copy} onCopyEmail={handleCopyEmail} />

        <MobileBottomDock activeSection={activeSection} copy={copy} />

        <ScrollChrome
          toastMsg={toastMsg}
          backToTopLabel={copy.backToTop}
        />

        <ProjectModal
          projectKey={activeProjectKey}
          lang={lang}
          copy={copy}
          onClose={() => setActiveProjectKey(null)}
          onSelectProject={(key) => setActiveProjectKey(key)}
        />

        <CommandPalette
          open={cmdOpen}
          lang={lang}
          copy={copy}
          onClose={() => setCmdOpen(false)}
          onJumpSection={handleJumpSection}
          onOpenProject={(key) => setActiveProjectKey(key)}
          onCopyEmail={handleCopyEmail}
          onToggleLang={() => setLang(lang === 'en' ? 'id' : 'en')}
          onReplayIntro={handleReplayIntro}
        />
      </div>
    </MotionConfig>
  );
}
