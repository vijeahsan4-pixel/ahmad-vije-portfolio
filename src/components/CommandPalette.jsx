import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Copy,
  FolderOpen,
  Globe,
  Hash,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { PROFILE, PROJECT_KEYS, PROJECTS } from '../data/portfolioData';
import { InstagramIcon, LinkedinIcon } from './SocialIcons';

export default function CommandPalette({
  open,
  lang,
  copy,
  onClose,
  onJumpSection,
  onOpenProject,
  onCopyEmail,
  onToggleLang,
  onReplayIntro,
}) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    setActiveIdx(0);
    setTimeout(() => inputRef.current?.focus(), 40);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const items = useMemo(() => {
    const all = [
      { id: 'sec-home', group: copy.cmd.sections, label: copy.nav.home, Icon: Hash, action: () => onJumpSection('home') },
      { id: 'sec-services', group: copy.cmd.sections, label: copy.nav.services, Icon: Hash, action: () => onJumpSection('services') },
      { id: 'sec-about', group: copy.cmd.sections, label: copy.nav.about, Icon: Hash, action: () => onJumpSection('about') },
      { id: 'sec-portfolio', group: copy.cmd.sections, label: copy.nav.portfolio, Icon: Hash, action: () => onJumpSection('portfolio') },
      { id: 'sec-contact', group: copy.cmd.sections, label: copy.nav.contact, Icon: Hash, action: () => onJumpSection('contact') },
      ...PROJECT_KEYS.map((key) => ({
        id: `proj-${key}`,
        group: copy.cmd.projects,
        label: PROJECTS[key].title,
        Icon: FolderOpen,
        action: () => onOpenProject(key),
      })),
      {
        id: 'act-ig',
        group: copy.cmd.actions,
        label: copy.cmd.openInstagram,
        Icon: InstagramIcon,
        action: () => window.open(PROFILE.instagram, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-li',
        group: copy.cmd.actions,
        label: copy.cmd.openLinkedin,
        Icon: LinkedinIcon,
        action: () => window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer'),
      },
      { id: 'act-copy', group: copy.cmd.actions, label: copy.cmd.copyEmail, Icon: Copy, action: onCopyEmail },
      { id: 'act-lang', group: copy.cmd.actions, label: copy.cmd.switchLang, Icon: Globe, action: onToggleLang },
      { id: 'act-intro', group: copy.cmd.actions, label: copy.cmd.replayIntro, Icon: Sparkles, action: onReplayIntro },
    ];

    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter((i) => `${i.label} ${i.group}`.toLowerCase().includes(q));
  }, [query, copy, lang, onJumpSection, onOpenProject, onCopyEmail, onToggleLang, onReplayIntro]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (items.length ? (i + 1) % items.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (items.length ? (i - 1 + items.length) % items.length : 0));
      } else if (e.key === 'Enter' && items[activeIdx]) {
        e.preventDefault();
        items[activeIdx].action();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, items, activeIdx, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[85] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/75 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-xl rounded-2xl bg-[#181818] border border-[#303030] shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-3.5 border-b border-[#2A2A2A] flex items-center gap-3">
              <Search className="w-4 h-4 text-orange shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.cmd.placeholder}
                className="flex-1 bg-transparent text-white placeholder:text-textMuted text-[16px] sm:text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="text-textMuted hover:text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {items.length === 0 && (
                <p className="py-8 text-center text-sm text-textMuted">{copy.cmd.empty}</p>
              )}
              {items.map((item, idx) => {
                const Icon = item.Icon;
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => {
                      item.action();
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                      active
                        ? 'bg-orange/15 text-white'
                        : 'text-textSecondary hover:bg-[#222] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-orange' : 'text-textMuted'}`} />
                      <span className="truncate font-semibold">{item.label}</span>
                    </span>
                    <span className="text-[11px] font-bold text-textMuted shrink-0">
                      {item.group}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
