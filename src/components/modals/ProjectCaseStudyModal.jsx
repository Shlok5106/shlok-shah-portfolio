import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Tag from '../primitives/Tag';
import Glass from '../primitives/Glass';
import ProjectMockup from '../ui/ProjectMockup';
import { backdropFade, drawerSlideIn } from '../../utils/motionVariants';

export default function ProjectCaseStudyModal({ project, onClose }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end overflow-hidden">
        
        {/* Backdrop */}
        <motion.div
          variants={backdropFade}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          aria-hidden="true"
        />

        {/* Slide-Over Drawer Container with Level-3 Glass Surface */}
        <motion.aside
          variants={drawerSlideIn}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative w-full max-w-2xl h-full glass-3 border-l border-border-hairline text-ink flex flex-col z-10 shadow-glass overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          
          {/* Top Header Bar */}
          <header className="px-6 sm:px-8 py-5 border-b border-border-hairline bg-bg-surface/70 flex items-start justify-between gap-4 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-3 font-sans text-xs text-ink-muted">
                <span className="text-accent font-medium">{project.year}</span>
                <span className="text-border-hairline">/</span>
                <span className="uppercase tracking-wider">{project.category}</span>
              </div>
              <h2 id="case-study-title" className="text-2xl sm:text-3xl text-ink font-medium tracking-tight">
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="glass-1 px-3 py-1.5 rounded-pill text-ink text-xs hover:border-hairline-strong transition-colors shrink-0"
              aria-label="Close case study"
            >
              Close [ESC]
            </button>
          </header>

          {/* Drawer Body Scroll */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 font-sans">
            
            {/* Outcome Pane */}
            <Glass level="1" className="p-5 rounded-pane space-y-1">
              <span className="text-xs text-accent uppercase tracking-wider block font-medium">
                Outcome
              </span>
              <p className="text-base text-ink font-normal leading-relaxed">
                {project.outcome}
              </p>
            </Glass>

            {/* Visual Schematic */}
            <div>
              <span className="text-xs text-ink-muted tracking-wider uppercase block mb-3 font-sans">
                Visual &amp; Schematic
              </span>
              <ProjectMockup project={project} className="rounded-control min-h-[240px]" />
            </div>

            {/* Problem & Approach */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Glass level="1" className="p-5 rounded-control space-y-2">
                <span className="text-xs text-accent uppercase tracking-wider block font-medium">
                  Problem
                </span>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {project.why}
                </p>
              </Glass>

              <Glass level="1" className="p-5 rounded-control space-y-2">
                <span className="text-xs text-accent uppercase tracking-wider block font-medium">
                  My Approach &amp; Role
                </span>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {project.whatIDid}
                </p>
              </Glass>
            </div>

            {/* Result & Evaluation Metrics */}
            <Glass level="1" className="p-5 rounded-control space-y-3">
              <span className="text-xs text-accent uppercase tracking-wider block font-medium">
                Result
              </span>
              <p className="text-sm text-ink leading-relaxed">
                {project.result}
              </p>

              {project.models && project.models.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-border-hairline">
                  {project.models.map((m, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs font-mono">
                      <span className="text-ink-muted">{m.name}</span>
                      <span className="text-accent">{m.accuracy}</span>
                    </div>
                  ))}
                </div>
              )}
            </Glass>

            {/* Learnings */}
            {project.learned && (
              <Glass level="1" className="p-5 rounded-control space-y-2">
                <span className="text-xs text-ink-muted uppercase tracking-wider block font-medium">
                  What I learned
                </span>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {project.learned}
                </p>
              </Glass>
            )}

            {/* Stack Technologies */}
            <div className="space-y-2 pt-2 border-t border-border-hairline">
              <span className="text-xs text-ink-muted uppercase tracking-wider block">
                Technologies
              </span>
              <div className="flex flex-wrap gap-2">
                {(project.stack || []).map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </div>

            {/* Code / Repository Links */}
            <div className="pt-2 border-t border-border-hairline flex items-center justify-between text-xs">
              <span className="text-ink-muted">Code &amp; Repositories:</span>
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline font-medium"
                >
                  View GitHub Repo ↗
                </a>
              ) : (
                <span className="text-ink-dim font-mono text-[11px]">
                  Code available on request
                </span>
              )}
            </div>

            {/* Clean Accordion Q&A */}
            {project.faq && project.faq.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-border-hairline">
                <span className="text-xs text-accent uppercase tracking-wider block font-medium">
                  Technical Q&amp;A
                </span>
                <div className="space-y-2">
                  {project.faq.map((item, fIdx) => {
                    const isOpen = openFaqIndex === fIdx;
                    return (
                      <div
                        key={fIdx}
                        className="glass-1 rounded-control overflow-hidden border border-border-hairline"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : fIdx)}
                          className="w-full p-3.5 text-left text-xs font-medium text-ink hover:text-accent transition-colors flex items-center justify-between"
                        >
                          <span>{item.q}</span>
                          <span className="text-ink-dim text-sm">{isOpen ? '−' : '+'}</span>
                        </button>
                        {isOpen && (
                          <div className="p-3.5 pt-0 text-xs text-ink-muted leading-relaxed border-t border-border-hairline/50">
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

          {/* Drawer Footer */}
          <footer className="p-4 px-6 sm:px-8 border-t border-border-hairline bg-bg-surface/70 flex items-center justify-between text-xs text-ink-dim shrink-0">
            <span>Shlok Shah · Case Study</span>
            <button
              type="button"
              onClick={onClose}
              className="hover:text-ink transition-colors uppercase tracking-wider"
            >
              Close
            </button>
          </footer>

        </motion.aside>
      </div>
    </AnimatePresence>
  );
}
