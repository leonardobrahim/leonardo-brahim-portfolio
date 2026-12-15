import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { Locale } from '../../types';

interface BackToTopProps {
  locale: Locale;
}

const BackToTop: React.FC<BackToTopProps> = ({ locale }) => {
  const [visible, setVisible] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldShow = latest > 360;
    if (shouldShow !== visible) {
      setVisible(shouldShow);
    }
  });

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const label = locale === 'pt' ? 'Voltar ao topo' : 'Back to top';

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleClick}
          aria-label={label}
          title={label}
          initial={{ opacity: 0, y: 14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          whileHover={{ scale: 1.07, y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#101114]/90 backdrop-blur-md border border-white/[0.1] hover:border-white/[0.2] shadow-[0_12px_32px_rgba(0,0,0,0.75)] flex items-center justify-center text-[#cdcdcd] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6363]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 44 44"
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          >
            <circle
              cx="22"
              cy="22"
              r="19"
              fill="none"
              stroke="rgba(255, 255, 255, 0.06)"
              strokeWidth="2"
            />
            <motion.circle
              cx="22"
              cy="22"
              r="19"
              fill="none"
              stroke="#ff6363"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>
          <ArrowUp className="w-4 h-4 relative z-10" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
