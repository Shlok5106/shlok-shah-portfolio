import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { fadeInUp } from '../../utils/motionVariants';

/**
 * Section Heading
 * Clean minimal heading: small plain-text title with a thin rule.
 * Absolutely no numbers or numerals.
 */
export default function SectionHeading({
  label,
  title,
  subtitle,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.header
      variants={shouldReduceMotion ? undefined : fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className={`border-b border-border-hairline pb-6 mb-12 sm:mb-16 ${className}`}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          {label && (
            <div className="font-sans text-xs tracking-wider uppercase text-accent font-medium">
              {label}
            </div>
          )}

          {title && (
            <h2 className="text-3xl sm:text-4xl text-ink font-normal tracking-tight">
              {title}
            </h2>
          )}
        </div>

        {subtitle && (
          <p className="font-sans text-sm sm:text-base text-ink-muted max-w-md leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </motion.header>
  );
}
