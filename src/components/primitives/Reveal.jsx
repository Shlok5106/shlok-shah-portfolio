import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { fadeInUp } from '../../utils/motionVariants';

export default function Reveal({
  children,
  delay = 0,
  className = '',
  variants = fadeInUp,
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={variants}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
