import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Terminal, Code2, Globe, Database, Server, Cpu,
  Layers, BarChart3, LineChart, Brain, Lock, Network, Binary,
  FileCode, Sparkles
} from 'lucide-react';
import Section from '../primitives/Section';
import SectionHeading from '../primitives/SectionHeading';
import Glass from '../primitives/Glass';
import { fadeInUp, staggerContainer } from '../../utils/motionVariants';

const skillCategories = [
  {
    id: 'languages',
    title: 'LANGUAGES',
    skills: [
      { name: 'PYTHON', icon: Terminal },
      { name: 'JAVASCRIPT', icon: FileCode },
      { name: 'JAVA', icon: Binary },
      { name: 'C++', icon: Code2 },
      { name: 'C', icon: Cpu },
      { name: 'SQL', icon: Database },
      { name: 'PHP', icon: Server },
    ],
  },
  {
    id: 'frontend',
    title: 'FRONTEND & WEB',
    skills: [
      { name: 'REACT', icon: Globe },
      { name: 'JAVASCRIPT', icon: FileCode },
      { name: 'HTML5', icon: Code2 },
      { name: 'CSS3', icon: Layers },
      { name: 'REST APIS', icon: Network },
      { name: 'TAILWIND CSS', icon: Sparkles },
    ],
  },
  {
    id: 'backend',
    title: 'BACKEND & SERVICES',
    skills: [
      { name: 'PHP', icon: Server },
      { name: 'REST APIS', icon: Network },
      { name: 'CRUD OPS', icon: Layers },
      { name: 'DISTRIBUTED SYSTEMS', icon: Network },
      { name: 'NETWORK SYSTEMS', icon: Server },
    ],
  },
  {
    id: 'databases',
    title: 'DATABASES & STORAGE',
    skills: [
      { name: 'SQL', icon: Database },
      { name: 'DBMS', icon: Database },
      { name: 'MYSQL', icon: Database },
      { name: 'RELATIONAL MODELING', icon: Layers },
      { name: 'FILE I/O', icon: Binary },
    ],
  },
  {
    id: 'aiml',
    title: 'AI/ML & DATA ANALYTICS',
    skills: [
      { name: 'SCIKIT-LEARN', icon: Brain },
      { name: 'PANDAS', icon: LineChart },
      { name: 'NUMPY', icon: Binary },
      { name: 'NLTK', icon: Brain },
      { name: 'POWER BI', icon: BarChart3 },
      { name: 'DATA ANALYSIS', icon: LineChart },
      { name: 'DATA SCIENCE', icon: Brain },
    ],
  },
  {
    id: 'corecs',
    title: 'CORE CS & SYSTEMS',
    skills: [
      { name: 'DSA', icon: Binary },
      { name: 'DAA', icon: Brain },
      { name: 'OPERATING SYSTEMS', icon: Cpu },
      { name: 'COMPUTER NETWORKS', icon: Network },
      { name: 'COA', icon: Layers },
      { name: 'OOP', icon: Code2 },
      { name: 'CRYPTOGRAPHY', icon: Lock },
    ],
  },
];

const marqueeItems = [
  'PYTHON', 'REACT', 'JAVASCRIPT', 'JAVA', 'C++', 'SQL', 'PANDAS',
  'SCIKIT-LEARN', 'POWER BI', 'PHP', 'MYSQL', 'DSA', 'OOP', 'OPERATING SYSTEMS',
  'NLTK', 'REST APIS', 'COMPUTER NETWORKS', 'HTML5', 'CSS3', 'CRYPTOGRAPHY', 'EMBEDDED C++'
];

export default function StackSection() {
  const shouldReduceMotion = useReducedMotion();
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);

  return (
    <Section id="stack" hasTopBorder={true}>
      
      {/* Section Header */}
      <SectionHeading
        label="Stack"
        title="Stack & technical skills"
        subtitle="Curated architecture of engineering technologies, systems concepts, and data frameworks across production and research."
      />

      {/* Terminal-style Section Header */}
      <div className="border border-border-hairline bg-bg-surface p-4 sm:p-5 rounded-control font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-ink-muted mb-8">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 bg-accent rounded-sm animate-pulse" />
          <span className="text-ink font-medium">$ stack --list</span>
          <span className="text-accent text-[11px]">// 6 CATEGORIES LOADED</span>
        </div>
        <div className="flex items-center gap-4 text-[11px] text-ink-dim">
          <span>ENV: NODE.JS &amp; PYTHON</span>
          <span className="text-accent">STATUS: PRODUCTION READY</span>
        </div>
      </div>

      {/* Infinite Marquee of Tech Names */}
      <div
        className="relative overflow-hidden py-3 border-y border-border-hairline mb-10 select-none group/marquee"
        onMouseEnter={() => setIsMarqueePaused(true)}
        onMouseLeave={() => setIsMarqueePaused(false)}
      >
        <div
          className="flex items-center gap-4 w-max"
          style={{
            animation: shouldReduceMotion ? 'none' : 'marqueeAnim 28s linear infinite',
            animationPlayState: isMarqueePaused ? 'paused' : 'running',
          }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-3 font-mono text-xs tracking-wider uppercase text-ink-muted px-3 py-1 rounded-pill glass-1 border border-border-hairline"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span>{item}</span>
            </div>
          ))}
        </div>
        <style>{`
          @keyframes marqueeAnim {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>

      {/* 6 Category Cards Grid: 1 col mobile, 2 tablet, 3 desktop */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
      >
        {skillCategories.map((cat, catIdx) => (
          <motion.div
            key={cat.id}
            variants={shouldReduceMotion ? undefined : fadeInUp}
            custom={catIdx}
            className="group h-full"
          >
            <Glass
              level="2"
              prismatic={true}
              className="p-6 sm:p-7 rounded-pane transition-all duration-300 hover:border-hairline-strong flex flex-col justify-between h-full"
            >
              <div>
                {/* Category Top Label matching Project Card */}
                <div className="flex items-center justify-between font-mono text-xs border-b border-border-hairline pb-4 mb-5">
                  <span className="uppercase tracking-wider text-accent font-sans font-medium text-xs flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-sm" />
                    {cat.title}
                  </span>
                  <span className="glass-1 px-2.5 py-1 rounded-pill text-[11px] text-ink-muted font-mono">
                    {cat.skills.length} MODULES
                  </span>
                </div>

                {/* Tech Pills Chip Collection */}
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {cat.skills.map((skill) => {
                    const IconComp = skill.icon;
                    return (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase rounded-full glass-1 text-ink-muted border border-border-hairline hover:-translate-y-0.5 hover:text-ink hover:border-accent/40 hover:bg-accent-subtle/30 hover:shadow-[0_0_12px_rgba(140,200,255,0.18)] transition-all duration-200 cursor-default"
                      >
                        {IconComp && <IconComp className="w-3.5 h-3.5 text-accent" />}
                        <span>{skill.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Subtle Terminal Note */}
              <div className="pt-6 mt-6 border-t border-border-hairline flex items-center justify-between text-[10px] font-mono text-ink-dim">
                <span>VERIFIED SKILLSET</span>
                <span className="text-accent">PRODUCTION GRADE</span>
              </div>
            </Glass>
          </motion.div>
        ))}
      </motion.div>

    </Section>
  );
}
