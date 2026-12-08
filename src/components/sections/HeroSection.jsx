import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Container from '../primitives/Container';
import MagneticButton from '../primitives/MagneticButton';
import Glass from '../primitives/Glass';
import { textLineReveal, fadeInUp, staggerContainer } from '../../utils/motionVariants';
import { profileData } from '../../data/profileData';
import { useTextScramble } from '../../utils/useTextScramble';

const roles = [
  'Full-Stack Developer',
  'Ex-MERN Stack Intern @ Radixweb',
  'B.Tech CSE Student (GPA 8.5)',
  'Applied ML & IoT Builder',
];

export default function HeroSection({ onOpenResume }) {
  const shouldReduceMotion = useReducedMotion();
  const [nameText, triggerNameScramble] = useTextScramble('Shlok Shah');
  const [roleIndex, setRoleIndex] = useState(0);

  // Smooth rotating role text
  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  const handleScrollToWork = (e) => {
    e.preventDefault();
    const elem = document.getElementById('work');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="main-content"
      className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-48 lg:pb-32 min-h-[94vh] flex flex-col justify-between overflow-hidden border-b border-border-hairline bg-bg-base text-ink"
    >
      {/* Floating Ambient Glow Orbs (Controlled Indigo & Cyan Accents) */}
      <div
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full pointer-events-none -z-10 blur-[120px] opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.45) 0%, rgba(6, 182, 212, 0.15) 70%, transparent 100%)'
        }}
      />
      <div
        className="absolute top-1/3 right-1/4 translate-x-1/3 w-[360px] h-[360px] rounded-full pointer-events-none -z-10 blur-[130px] opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, rgba(56, 189, 248, 0.2) 70%, transparent 100%)'
        }}
      />

      <Container className="relative z-10 space-y-10 sm:space-y-14">
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-10 sm:space-y-12"
        >
          {/* Metadata Datum Row with Live Status Dot */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-hairline pb-4 text-xs font-sans">
            <div className="flex items-center gap-3 text-ink-muted">
              <span className="text-ink font-medium">Shlok Shah</span>
              <span className="text-border-hairline">/</span>
              <span>Ahmedabad, India (IST)</span>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-ink">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              </span>
              <span className="text-ink-muted">Available for software engineering &amp; internship roles</span>
            </div>
          </div>

          {/* Grid Layout: Giant Headline + Glass "Now" Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* The Star of the Page: Giant Hero Headline */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Terminal-style live role badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a0a0a] border border-border-hairline font-mono text-[11px] text-accent">
                <span className="text-ink-dim">❯</span>
                <span className="text-ink">{roles[roleIndex]}</span>
                <span className="w-1.5 h-3 bg-accent animate-pulse" />
              </div>

              {/* Main Headline: "Hi, I'm Shlok Shah." with Shimmer Sweep & Letter Ripple */}
              <div className="overflow-hidden">
                <motion.h1
                  variants={shouldReduceMotion ? undefined : textLineReveal}
                  className="text-hero-giant text-ink tracking-tight leading-[1.04] break-words"
                >
                  <span className="font-light text-ink-muted block sm:inline">Hi, I&apos;m </span>
                  <span
                    onMouseEnter={triggerNameScramble}
                    className="name-shimmer font-extrabold cursor-default inline-block relative select-none"
                    title="Hover to scramble name"
                  >
                    {nameText}
                  </span>
                  <span className="text-accent">.</span>
                </motion.h1>
              </div>

              {/* Core Positioning Subheadline */}
              <motion.div
                variants={shouldReduceMotion ? undefined : fadeInUp}
                className="space-y-3 pt-1"
              >
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-light text-ink-muted tracking-tight leading-snug">
                  From sensors to <span className="text-accent font-medium">React</span>: I build things that run.
                </h2>

                <p className="text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
                  Computer Science student at Indus University (GPA 8.5) who completed a MERN Stack internship at Radixweb. Focused on responsive web interfaces, REST APIs, and applied data systems.
                </p>
              </motion.div>
            </div>

            {/* Glass "Now" Card beside headline */}
            <div className="lg:col-span-4 flex lg:justify-end">
              <Glass level="2" className="spotlight-card p-6 rounded-2xl w-full max-w-sm space-y-4">
                <div className="flex items-center justify-between border-b border-border-hairline pb-3">
                  <span className="font-sans text-xs uppercase tracking-wider text-accent font-medium">Now</span>
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                  </span>
                </div>

                <div className="space-y-2.5 text-xs font-sans text-ink leading-relaxed">
                  <div>
                    <span className="text-ink-muted">Recent:</span> MERN Stack Intern at <strong className="text-ink font-medium">Radixweb</strong> (Jul – Oct 2026)
                  </div>
                  <div>
                    <span className="text-ink-muted">Study:</span> B.Tech CSE at <strong className="text-ink font-medium">Indus University</strong> (GPA 8.5)
                  </div>
                  <div>
                    <span className="text-ink-muted">Focus:</span> React interfaces, REST APIs &amp; NLP pipelines
                  </div>
                </div>
              </Glass>
            </div>
          </div>

          {/* Action Row: Primary Button with Light-Sweep Shine + Glass Buttons */}
          <motion.div
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <MagneticButton
              as="a"
              href="#work"
              onClick={handleScrollToWork}
              className="group relative px-6 py-3 rounded-full bg-accent text-accent-contrast font-medium text-sm hover:bg-accent-hover transition-all shadow-[0_0_20px_rgba(140,200,255,0.25)] flex items-center gap-2 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>See work</span>
              <span className="group-hover:translate-y-0.5 transition-transform duration-200">↓</span>
            </MagneticButton>

            <button
              type="button"
              onClick={onOpenResume}
              className="glass-1 px-5 py-3 rounded-full text-sm text-ink hover:text-accent hover:border-hairline-strong transition-all flex items-center gap-2 border border-border-hairline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Resume</span>
              <span className="text-ink-muted group-hover:text-accent transition-colors">↗</span>
            </button>

            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-1 px-5 py-3 rounded-full text-sm text-ink hover:text-accent hover:border-hairline-strong transition-all flex items-center gap-2 border border-border-hairline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              GitHub
            </a>

            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-1 px-5 py-3 rounded-full text-sm text-ink hover:text-accent hover:border-hairline-strong transition-all flex items-center gap-2 border border-border-hairline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              LinkedIn
            </a>
          </motion.div>

        </motion.div>
      </Container>

      {/* Gentle Bouncing "Scroll to Explore" Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="w-full flex justify-center pt-8 pb-2 pointer-events-none"
      >
        <div className="flex flex-col items-center gap-2 text-ink-muted text-xs font-mono">
          <span className="text-[10px] tracking-widest uppercase text-ink-dim">SCROLL TO EXPLORE</span>
          <motion.div
            animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-border-hairline flex items-start justify-center p-1"
          >
            <div className="w-1 h-2 rounded-full bg-accent" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
