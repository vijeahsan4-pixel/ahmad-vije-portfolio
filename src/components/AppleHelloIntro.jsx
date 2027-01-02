import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function AppleHelloIntro({ open, onDone, tapHint }) {
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      onDone();
    }, 2850);

    const onKey = (e) => {
      if (e.key === 'Escape') onDone();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onDone]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="status"
          aria-label="Hello welcome intro"
          onClick={onDone}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#121212] cursor-pointer select-none"
          style={{ height: '100dvh' }}
        >
          <div className="apple-hello-glow" aria-hidden="true" />
          <div className="relative z-10 flex flex-col items-center px-6">
            <svg
              className="h-auto overflow-visible"
              style={{ width: 'min(84vw, 520px)' }}
              viewBox="0 0 560 190"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <filter id="reactHelloGlow" x="-18%" y="-24%" width="136%" height="148%">
                  <feGaussianBlur stdDeviation="2.6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient
                  id="reactHelloGrad"
                  x1="36"
                  y1="95"
                  x2="516"
                  y2="95"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="62%" stopColor="#FFE5CC" />
                  <stop offset="100%" stopColor="#FD6F00" />
                </linearGradient>
              </defs>

              <motion.path
                d="M 38 128 C 74 114, 110 64, 116 32 C 119 18, 104 18, 96 40 C 84 72, 72 120, 68 148 C 80 124, 104 94, 124 96 C 138 98, 130 128, 130 144 C 130 154, 142 154, 160 140 C 182 124, 208 110, 206 98 C 204 86, 186 86, 174 106 C 162 126, 170 152, 198 150 C 222 148, 240 132, 256 106 C 278 72, 296 42, 292 28 C 288 18, 274 26, 266 56 C 254 96, 248 132, 258 146 C 268 158, 292 148, 318 110 C 342 74, 362 42, 358 28 C 354 18, 340 26, 332 56 C 320 96, 314 132, 324 146 C 334 158, 360 148, 388 124"
                stroke="url(#reactHelloGrad)"
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#reactHelloGlow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  pathLength: { duration: 1.85, delay: 0.12, ease: [0.37, 0.02, 0.2, 1] },
                  opacity: { duration: 0.1, delay: 0.12 },
                }}
              />

              <motion.path
                d="M 446 102 C 434 86, 404 90, 392 116 C 380 140, 398 156, 424 152 C 448 148, 460 124, 448 104 C 442 94, 430 100, 438 110 C 448 124, 478 124, 512 104"
                stroke="url(#reactHelloGrad)"
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#reactHelloGlow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  pathLength: { duration: 0.62, delay: 1.92, ease: [0.37, 0.02, 0.2, 1] },
                  opacity: { duration: 0.08, delay: 1.92 },
                }}
              />
            </svg>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 2.18 }}
              className="mt-5 text-[11px] font-bold uppercase tracking-[0.28em] text-[#707070]"
            >
              Ahmad Vije Ahsan
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.8 }}
              className="mt-8 text-[11px] text-[#5C5C5C] tracking-wide"
            >
              {tapHint}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
