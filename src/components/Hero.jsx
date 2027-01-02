import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { FolderOpen, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { InstagramIcon, LinkedinIcon } from './SocialIcons';

function CountUp({ target, suffix, active }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    let frame = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setVal(Math.round(eased * target));
      if (p < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, active]);

  return (
    <>
      {val}
      {suffix}
    </>
  );
}

export default function Hero({ copy, introDone }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 180, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 180, damping: 20 });
  const bgX = useSpring(useMotionValue(0), { stiffness: 140, damping: 22 });
  const bgY = useSpring(useMotionValue(0), { stiffness: 140, damping: 22 });

  const handleParallax = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    rawX.set(x);
    rawY.set(y);
    bgX.set(-x * 0.6);
    bgY.set(-y * 0.6);
  };

  const resetParallax = () => {
    rawX.set(0);
    rawY.set(0);
    bgX.set(0);
    bgY.set(0);
  };

  const handleSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
    e.currentTarget.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  const stagger = (delay) => ({
    initial: { opacity: 0, y: 18 },
    animate: introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 0.68, delay, ease: [0.16, 1, 0.3, 1] },
  });

  const socialItems = [
    { href: PROFILE.instagram, label: 'Instagram', Icon: InstagramIcon, external: true },
    { href: PROFILE.linkedin, label: 'LinkedIn', Icon: LinkedinIcon, external: true },
    { href: `mailto:${PROFILE.email}`, label: 'Email', Icon: Mail, external: false },
    { href: '#portfolio', label: 'Portfolio', Icon: FolderOpen, external: false },
  ];

  return (
    <section
      id="home"
      className="hero-section-bg relative pt-20 sm:pt-28 lg:pt-24 pb-12 sm:pb-16 lg:pb-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:min-h-[calc(100vh-88px)] grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-8 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 order-2 lg:order-1 text-center lg:text-left">
          <motion.p
            {...stagger(0)}
            className="text-textMuted text-base sm:text-[22px] font-semibold leading-snug"
          >
            {copy.hero.greeting}
          </motion.p>

          <motion.p
            {...stagger(0.08)}
            className="mt-1 text-textSecondary text-xl sm:text-[28px] font-bold leading-snug"
          >
            {PROFILE.name}
          </motion.p>

          <motion.h1
            {...stagger(0.16)}
            className="hero-title-gradient mt-1.5 sm:mt-2 text-[2.2rem] sm:text-[3.5rem] xl:text-[4.2rem] font-black leading-[1.08] tracking-tight"
          >
            {PROFILE.role}
          </motion.h1>

          {/* 4 Circular Quick Action Icons */}
          <motion.div
            {...stagger(0.24)}
            className="mt-5 sm:mt-6 flex items-center justify-center lg:justify-start gap-3.5 sm:gap-4"
          >
            {socialItems.map(({ href, label, Icon, external }) => (
              <motion.a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                className="social-circle"
                aria-label={label}
                title={label}
              >
                <Icon className="w-[18px] h-[18px]" strokeWidth={1.8} />
              </motion.a>
            ))}
          </motion.div>

          {/* Buttons: Hire Me + Instagram & LinkedIn */}
          <motion.div
            {...stagger(0.32)}
            className="mt-7 sm:mt-9 grid grid-cols-2 sm:inline-flex sm:flex-wrap gap-3 sm:gap-3.5 w-full max-w-[360px] mx-auto lg:mx-0 lg:w-auto lg:max-w-none"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="btn-orange col-span-2 sm:col-span-1 min-h-[48px] !px-7"
            >
              {copy.btn.hireMe}
            </motion.a>
            <motion.a
              href={PROFILE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Instagram @_vijea"
              className="btn-outline-grey min-h-[48px] !px-4 hover:!border-orange hover:!text-orange"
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
              aria-label="LinkedIn Vije Ahsan"
              className="btn-outline-grey min-h-[48px] !px-4 hover:!border-orange hover:!text-orange"
            >
              <LinkedinIcon className="w-[18px] h-[18px] shrink-0" />
              <span>LinkedIn</span>
            </motion.a>
          </motion.div>

          {/* Stat Box */}
          <motion.div
            {...stagger(0.4)}
            onPointerMove={handleSpotlight}
            className="hero-stats-card spotlight-card mt-8 sm:mt-12 max-w-[500px] mx-auto lg:mx-0 grid grid-cols-3 text-center lg:text-left"
          >
            {PROFILE.stats.map((stat, idx) => (
              <div
                key={stat.labelKey}
                className={`hero-stat-item ${
                  idx === 0
                    ? 'px-2 sm:pl-0 sm:pr-5'
                    : idx === 1
                    ? 'px-2 sm:px-5'
                    : 'px-2 sm:pl-5 sm:pr-0'
                }`}
              >
                <p className="text-orange text-[21px] sm:text-[24px] font-bold leading-none">
                  <CountUp target={stat.value} suffix={stat.suffix} active={introDone} />
                </p>
                <p className="mt-2 text-textPrimary text-[11.5px] sm:text-[16px] font-bold leading-tight">
                  {copy.hero[stat.labelKey]}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Monochrome Portrait Circle with Spring Parallax */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end pt-6 sm:pt-10 lg:pt-8">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={introDone ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            onPointerMove={handleParallax}
            onPointerLeave={resetParallax}
            className="hero-portrait-stage"
          >
            <motion.div
              className="hero-circle-bg"
              style={{ x: bgX, y: bgY }}
              aria-hidden="true"
            />
            <div className="hero-portrait-mask">
              <motion.img
                src={PROFILE.portrait}
                alt={`${PROFILE.name} — ${PROFILE.role}`}
                style={{ x: springX, y: springY, translateX: '-49%' }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
