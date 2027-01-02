import React from 'react';
import { Copy, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { InstagramIcon, LinkedinIcon } from './SocialIcons';

export default function Footer({ copy, onCopyEmail }) {
  const links = [
    { id: 'home', label: copy.nav.home },
    { id: 'services', label: copy.nav.services },
    { id: 'about', label: copy.nav.about },
    { id: 'portfolio', label: copy.nav.portfolio },
    { id: 'contact', label: copy.nav.contact },
  ];

  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface pt-14 pb-8 border-t border-[#242424]">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 text-center">
        <button
          type="button"
          onClick={() => jumpTo('home')}
          className="logo-gradient inline-block text-[28px] font-black tracking-wide leading-none cursor-pointer"
        >
          {PROFILE.brand}
        </button>

        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-9 gap-y-3 text-sm font-medium text-textSecondary">
          {links.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  jumpTo(item.id);
                }}
                className="hover:text-orange transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex items-center justify-center gap-4">
          <a
            href={PROFILE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="social-circle"
            aria-label="Instagram"
            title="Instagram @_vijea"
          >
            <InstagramIcon className="w-[18px] h-[18px]" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="social-circle"
            aria-label="LinkedIn"
            title="LinkedIn Vije Ahsan"
          >
            <LinkedinIcon className="w-[18px] h-[18px]" />
          </a>
          <a href={`mailto:${PROFILE.email}`} className="social-circle" aria-label="Email">
            <Mail className="w-[18px] h-[18px]" strokeWidth={1.8} />
          </a>
          <button
            type="button"
            onClick={onCopyEmail}
            className="social-circle cursor-pointer"
            aria-label="Copy Email"
          >
            <Copy className="w-[17px] h-[17px]" strokeWidth={1.8} />
          </button>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-textSecondary">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 hover:text-orange transition-colors"
          >
            <Mail className="w-4 h-4 text-orange" />
            {PROFILE.email}
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin className="w-4 h-4 text-orange" />
            {PROFILE.location}
          </span>
        </div>

        <div className="mt-9 pt-6 border-t border-[#2E2E2E] text-xs text-textMuted">
          &copy; {new Date().getFullYear()} {PROFILE.name} — {PROFILE.role}.
        </div>
      </div>
    </footer>
  );
}
