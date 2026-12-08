import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { precisionEase } from '../../utils/motionVariants';

export default function PageIntro() {
  const shouldReduceMotion = useReducedMotion();
  const [isShowing, setIsShowing] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem('shlok-intro-seen');
    } catch {
      return false;
    }
  });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || !isShowing) return;

    try {
      sessionStorage.setItem('shlok-intro-seen', 'true');
    } catch {
      // ignore
    }

    const start = performance.now();
    const duration = 900; // Under 1.2s requirement
    let animFrame;
    let timer;

    const frame = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      setCount(Math.floor(progress * 100));

      if (progress < 1) {
        animFrame = requestAnimationFrame(frame);
      } else {
        timer = setTimeout(() => setIsShowing(false), 180);
      }
    };

    animFrame = requestAnimationFrame(frame);

    return () => {
      if (animFrame) cancelAnimationFrame(animFrame);
      if (timer) clearTimeout(timer);
    };
  }, [shouldReduceMotion, isShowing]);

  if (shouldReduceMotion || !isShowing) return null;

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.35, ease: precisionEase }}
        className="fixed inset-0 z-[1000] bg-bg-base flex flex-col justify-between p-6 sm:p-12 font-sans select-none overflow-hidden"
      >
        {/* Light band sweeping across surface on wakeup */}
        <motion.div
          initial={{ x: '-100%', opacity: 0 }}
          animate={{ x: '200%', opacity: [0, 0.6, 0] }}
          transition={{ duration: 1.1, ease: precisionEase }}
          className="absolute inset-y-0 w-1/2 pointer-events-none -skew-x-12"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(140, 200, 255, 0.25), rgba(155, 231, 245, 0.35), transparent)'
          }}
        />

        {/* Top metadata */}
        <div className="flex justify-between items-center text-xs text-ink-muted">
          <span>Shlok Shah</span>
          <span>Ahmedabad, India</span>
        </div>

        {/* Center Name & Progress Counter */}
        <div className="space-y-3 max-w-xl">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.6, ease: precisionEase }}
              className="text-4xl sm:text-6xl font-medium text-ink tracking-tight"
            >
              Shlok Shah
            </motion.h1>
          </div>
          <p className="text-xs text-ink-muted">
            Computer Science &amp; Engineering · Indus University (GPA 8.5) · Radixweb Intern
          </p>
        </div>

        {/* Bottom Line Draw & Percentage Counter */}
        <div className="space-y-2">
          <div className="flex justify-between items-baseline text-xs text-ink-muted">
            <span className="text-accent font-medium text-[11px] font-mono">SURFACE INITIALIZING</span>
            <span className="text-ink font-mono text-xs">{count}%</span>
          </div>
          <div className="w-full h-[1px] bg-border-hairline overflow-hidden">
            <div
              style={{ width: `${count}%` }}
              className="h-full bg-accent transition-all duration-75"
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
