import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

export default function ScrollChrome({ toastMsg, backToTopLabel }) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const [showBtt, setShowBtt] = useState(false);

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      setShowBtt(v > 0.14);
    });
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <>
      {/* Top Reading Progress Bar */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[80] pointer-events-none bg-gradient-to-r from-[#984300] via-orange to-[#FF9642]"
        aria-hidden="true"
      />

      {/* Floating Back-to-Top Button with Scroll Ring */}
      <AnimatePresence>
        {showBtt && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={backToTopLabel}
            initial={{ opacity: 0, y: 14, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.9 }}
            whileTap={{ scale: 0.92 }}
            className="fixed right-3.5 lg:right-5 z-[60] w-[42px] h-[42px] lg:w-[46px] lg:h-[46px] rounded-full bg-surface/95 border border-[#323232] text-white hover:text-orange flex items-center justify-center shadow-2xl cursor-pointer bottom-[calc(5.25rem+env(safe-area-inset-bottom))] lg:bottom-5"
          >
            <svg
              className="absolute -inset-px w-[calc(100%+2px)] h-[calc(100%+2px)] -rotate-90 pointer-events-none"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <motion.circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                stroke="#FD6F00"
                strokeWidth="2.2"
                strokeLinecap="round"
                style={{ pathLength: smoothProgress }}
              />
            </svg>
            <ChevronUp className="w-4 h-4 relative z-10" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 12, x: '-50%' }}
            className="fixed left-1/2 z-[95] pointer-events-none max-w-[calc(100vw-2rem)] bottom-[calc(5.35rem+env(safe-area-inset-bottom))] lg:bottom-6"
          >
            <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-surface border border-[#3A3A3A] text-white shadow-2xl text-sm font-bold whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-orange shrink-0" />
              <span className="truncate">{toastMsg}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
