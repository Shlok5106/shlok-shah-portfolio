import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LinkArrow from '../primitives/LinkArrow';
import { RESUME_URL } from '../../data/profileData';
import { backdropFade, drawerSlideIn } from '../../utils/motionVariants';

export default function ResumeModal({ onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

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

        {/* Slide-Over Drawer with Glass-3 surface */}
        <motion.aside
          variants={drawerSlideIn}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative w-full max-w-4xl h-full glass-3 border-l border-border-hairline text-ink flex flex-col z-10 shadow-glass overflow-hidden font-sans"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-viewer-title"
        >
          {/* Header */}
          <header className="px-6 sm:px-8 py-5 border-b border-border-hairline bg-bg-surface/70 flex items-start justify-between gap-4 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-3 text-xs text-ink-muted">
                <span className="text-accent font-medium">Curriculum Vitae</span>
                <span className="text-border-hairline">·</span>
                <span>PDF Format</span>
              </div>
              <h2 id="resume-viewer-title" className="text-xl sm:text-2xl text-ink font-medium tracking-tight">
                Shlok Shah — Resume
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="glass-1 px-3.5 py-1.5 rounded-pill text-ink text-xs hover:border-hairline-strong transition-colors shrink-0"
              aria-label="Close resume viewer"
            >
              Close [ESC]
            </button>
          </header>

          {/* Action Bar */}
          <div className="px-6 sm:px-8 py-3.5 border-b border-border-hairline bg-bg-base/40 flex flex-wrap items-center justify-between gap-3 shrink-0 text-xs">
            <span className="text-ink-muted">
              B.Tech CSE (GPA 8.5/10) · Radixweb MERN Stack Intern
            </span>

            <div className="flex items-center gap-3">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass text-xs py-1.5 px-3 flex items-center gap-1.5"
              >
                <span>Open in Tab</span>
                <LinkArrow />
              </a>

              <a
                href={RESUME_URL}
                download="Shlok_Shah_Resume.pdf"
                className="btn-primary text-xs py-1.5 px-4 flex items-center gap-1.5"
              >
                <span>Download PDF</span>
                <span>↓</span>
              </a>
            </div>
          </div>

          {/* Document Content View Area */}
          <div className="flex-1 bg-bg-surface p-4 sm:p-6 overflow-hidden">
            <iframe
              src={`${RESUME_URL}#toolbar=1`}
              title="Shlok Shah Resume PDF Document"
              className="w-full h-full rounded-control border border-border-hairline bg-bg-elevated shadow-sm"
            />
          </div>

          {/* Footer */}
          <footer className="px-6 sm:px-8 py-3.5 border-t border-border-hairline bg-bg-surface/70 flex items-center justify-between text-xs text-ink-dim shrink-0">
            <span>Verified Document</span>
            <button
              type="button"
              onClick={onClose}
              className="hover:text-ink transition-colors uppercase tracking-wider"
            >
              Close Viewer
            </button>
          </footer>

        </motion.aside>
      </div>
    </AnimatePresence>
  );
}
