import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { credentialsData } from '../../data/credentialsData';
import { precisionEase } from '../../utils/motionVariants';

export default function CertificateModal({ certificate, onClose, onSelectCertificate }) {
  const [isZoomed, setIsZoomed] = useState(false);
  const modalRef = useRef(null);

  const validCerts = credentialsData.filter((c) => Boolean(c.file && !c.file.startsWith('TODO')));
  const currValidIdx = validCerts.findIndex((c) => c.id === certificate?.id);

  const handlePrev = useCallback(() => {
    if (validCerts.length <= 1) return;
    const prevIdx = (currValidIdx - 1 + validCerts.length) % validCerts.length;
    setIsZoomed(false);
    onSelectCertificate(validCerts[prevIdx]);
  }, [currValidIdx, onSelectCertificate, validCerts]);

  const handleNext = useCallback(() => {
    if (validCerts.length <= 1) return;
    const nextIdx = (currValidIdx + 1) % validCerts.length;
    setIsZoomed(false);
    onSelectCertificate(validCerts[nextIdx]);
  }, [currValidIdx, onSelectCertificate, validCerts]);

  // Keyboard navigation: Esc, Left Arrow, Right Arrow
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, handlePrev, handleNext]);

  // Trap focus inside modal
  useEffect(() => {
    modalRef.current?.focus();
  }, []);

  if (!certificate || !certificate.file) return null;

  const isImage = (fileUrl) => {
    if (!fileUrl) return false;
    const lower = fileUrl.toLowerCase();
    return lower.endsWith('.png') || lower.endsWith('.jpg') || lower.endsWith('.jpeg') || lower.endsWith('.webp');
  };

  const imageMode = isImage(certificate.file);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
          aria-hidden="true"
        />

        {/* Modal Window */}
        <motion.div
          ref={modalRef}
          tabIndex={-1}
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.3, ease: precisionEase }}
          className="relative w-full max-w-5xl h-[92vh] bg-[#0A0A0A] border border-[#262626] rounded-2xl sm:rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] flex flex-col z-10 overflow-hidden font-sans outline-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-viewer-title"
        >
          {/* Header */}
          <header className="px-5 sm:px-8 py-4 border-b border-[#262626] bg-[#050505] flex items-center justify-between gap-4 shrink-0">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2.5 text-xs text-[#A3A3A3]">
                <span className="text-cyan-400 font-mono font-medium uppercase tracking-wider text-[11px]">
                  {certificate.category}
                </span>
                <span className="text-[#404040]">·</span>
                <span className="truncate">{certificate.issuer}</span>
                {certificate.date && !certificate.date.startsWith('TODO') && (
                  <>
                    <span className="text-[#404040]">·</span>
                    <span className="text-[#737373] font-mono text-[11px]">{certificate.date}</span>
                  </>
                )}
              </div>
              <h2 id="cert-viewer-title" className="text-lg sm:text-xl text-white font-medium tracking-tight truncate">
                {certificate.title}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Prev / Next Header Buttons */}
              <button
                type="button"
                onClick={handlePrev}
                title="Previous certificate (Left Arrow)"
                className="w-8 h-8 rounded-full bg-[#111111] border border-[#262626] hover:border-[#404040] hover:text-cyan-400 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                aria-label="Previous certificate"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                title="Next certificate (Right Arrow)"
                className="w-8 h-8 rounded-full bg-[#111111] border border-[#262626] hover:border-[#404040] hover:text-cyan-400 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                aria-label="Next certificate"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-[#111111] border border-[#262626] hover:border-[#404040] hover:text-white text-[#A3A3A3] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ml-1"
                aria-label="Close document viewer (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Viewer Area */}
          <div className="flex-1 bg-[#000000] p-3 sm:p-6 overflow-hidden flex items-center justify-center relative">
            {imageMode ? (
              <div
                onClick={() => setIsZoomed((prev) => !prev)}
                className={`w-full h-full flex items-center justify-center overflow-auto rounded-xl bg-[#050505] border border-[#262626] p-2 select-none ${
                  isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                title={isZoomed ? 'Click to zoom out' : 'Click to zoom in'}
              >
                <img
                  src={certificate.file}
                  alt={certificate.title}
                  className={`object-contain transition-transform duration-300 rounded-lg ${
                    isZoomed ? 'scale-150 max-w-none' : 'max-h-full max-w-full'
                  }`}
                />
              </div>
            ) : (
              <div className="w-full h-full rounded-xl border border-[#262626] bg-[#050505] overflow-hidden">
                <iframe
                  src={`${certificate.file}#toolbar=1&navpanes=0`}
                  title={certificate.title}
                  className="w-full h-full rounded-xl bg-bg-elevated"
                />
              </div>
            )}

            {/* Floating zoom indicator for images */}
            {imageMode && (
              <button
                type="button"
                onClick={() => setIsZoomed((prev) => !prev)}
                className="absolute bottom-6 right-6 px-3 py-1.5 rounded-full bg-[#111111]/90 backdrop-blur-md border border-[#262626] text-xs text-white hover:text-cyan-400 flex items-center gap-1.5 shadow-lg transition-colors font-mono"
              >
                {isZoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                <span>{isZoomed ? 'Reset' : 'Zoom'}</span>
              </button>
            )}
          </div>

          {/* Footer Controls */}
          <footer className="px-5 sm:px-8 py-3.5 border-t border-[#262626] bg-[#050505] flex flex-wrap items-center justify-between gap-3 text-xs text-[#A3A3A3] shrink-0 font-sans">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] text-[#737373]">
                {currValidIdx + 1} of {validCerts.length}
              </span>
              <span className="hidden sm:inline text-[#404040]">·</span>
              <span className="hidden sm:inline text-[#737373] text-[11px]">
                Navigate with ← and → keys, Esc to close
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#262626] hover:border-[#404040] hover:text-white text-[#A3A3A3] flex items-center gap-1.5 transition-colors font-medium"
              >
                <span>Open in new tab</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={certificate.file}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-full bg-accent text-accent-contrast hover:bg-accent-hover flex items-center gap-1.5 font-bold transition-colors shadow-[0_0_15px_rgba(140,200,255,0.25)]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </a>
            </div>
          </footer>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
