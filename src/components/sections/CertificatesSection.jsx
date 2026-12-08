import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Eye, FileText } from 'lucide-react';
import Section from '../primitives/Section';
import SectionHeading from '../primitives/SectionHeading';
import { credentialsData } from '../../data/credentialsData';
import { fadeInUp, staggerContainer } from '../../utils/motionVariants';

const filterCategories = [
  'All',
  'AWS',
  'Google',
  'HubSpot',
  'Industry',
  'Internships',
];

function CertificateThumbnail({ file, title }) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  if (!file || file.startsWith('TODO') || hasError) {
    return (
      <div className="w-full h-full bg-[#050505] flex flex-col items-center justify-center p-4 text-center">
        <FileText className="w-8 h-8 text-[#737373] mb-2" />
        <span className="text-xs text-[#A3A3A3] line-clamp-2">{title}</span>
        <span className="text-[10px] text-cyan-400 font-mono mt-1">In Progress</span>
      </div>
    );
  }

  const isImg = file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.jpeg') || file.endsWith('.webp');

  return (
    <div className="relative w-full h-full bg-[#050505] overflow-hidden">
      {/* Loading Skeleton */}
      {isLoading && (
        <div className="absolute inset-0 bg-[#111111] animate-pulse flex items-center justify-center">
          <FileText className="w-6 h-6 text-[#404040]" />
        </div>
      )}

      {isImg ? (
        <img
          src={file}
          alt={title}
          loading="lazy"
          decoding="async"
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <iframe
          src={`${file}#toolbar=0&navpanes=0&scrollbar=0&page=1&view=FitH`}
          title={title}
          loading="lazy"
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          className="w-full h-full border-0 pointer-events-none transition-transform duration-500 group-hover:scale-105 bg-[#0C0E13]"
        />
      )}

      {/* Hover Overlay with Eye Icon */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-sans text-xs font-semibold backdrop-blur-[2px] pointer-events-none">
        <Eye className="w-4 h-4 text-cyan-400" />
        <span>Open preview</span>
      </div>
    </div>
  );
}

export default function CertificatesSection({ onSelectCertificate }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const shouldReduceMotion = useReducedMotion();

  // Filter with counts
  const filterCounts = useMemo(() => {
    const counts = { All: credentialsData.length };
    filterCategories.slice(1).forEach((cat) => {
      counts[cat] = credentialsData.filter((c) => c.category === cat).length;
    });
    return counts;
  }, []);

  const filteredCredentials = useMemo(() => {
    if (activeFilter === 'All') return credentialsData;
    return credentialsData.filter((c) => c.category === activeFilter);
  }, [activeFilter]);

  return (
    <Section id="credentials" hasTopBorder={true}>
      
      {/* Section Header */}
      <SectionHeading
        label="Credentials"
        title="Verified certifications & credentials"
        subtitle="Accredited technical credentials, professional badges, and verified industry training with real document previews."
      />

      {/* Filter Tabs on Top */}
      <div className="mb-10 flex flex-wrap items-center gap-2 border-b border-border-hairline pb-4">
        {filterCategories.map((cat) => {
          const isActive = activeFilter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`relative px-4 py-2 rounded-full font-sans text-xs sm:text-sm font-medium transition-colors flex items-center gap-2 ${
                isActive
                  ? 'bg-accent text-accent-contrast font-semibold shadow-[0_0_15px_rgba(140,200,255,0.25)]'
                  : 'glass-1 text-ink-muted hover:text-ink border border-border-hairline hover:border-hairline-strong'
              }`}
            >
              <span>{cat}</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                isActive ? 'bg-accent-contrast/20 text-accent-contrast' : 'bg-bg-elevated text-ink-dim'
              }`}>
                {filterCounts[cat] || 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3-Column Desktop / 2-Column Tablet / 1-Column Mobile Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredCredentials.map((cred) => {
            const hasFile = Boolean(cred.file && !cred.file.startsWith('TODO'));

            return (
              <motion.article
                key={cred.id}
                variants={shouldReduceMotion ? undefined : fadeInUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => {
                  if (hasFile) onSelectCertificate(cred);
                }}
                className={`group cursor-pointer rounded-2xl sm:rounded-3xl border border-[#262626] bg-[#0A0A0A] hover:border-[#404040] transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-[0_1px_0_rgba(255,255,255,0.05)_inset,0_20px_50px_-20px_rgba(0,0,0,0.9)]`}
              >
                <div>
                  {/* Fixed Aspect Ratio Thumbnail at top */}
                  <div className="relative aspect-[16/10] border-b border-[#262626] overflow-hidden">
                    <CertificateThumbnail file={cred.file} title={cred.title} />
                  </div>

                  {/* Body Content */}
                  <div className="p-5 sm:p-6 space-y-3.5">
                    {/* Top Row: Category + Date Pill */}
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">
                        {cred.category}
                      </span>
                      {cred.date && !cred.date.startsWith('TODO') && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#111111] border border-[#262626] text-[10px] text-[#A3A3A3]">
                          {cred.date}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-medium text-white group-hover:text-cyan-300 transition-colors leading-snug line-clamp-2">
                      {cred.title}
                    </h3>

                    {/* Issuer */}
                    <div className="text-xs text-[#A3A3A3] font-sans">
                      {cred.issuer}
                    </div>

                    {/* Description */}
                    <p className="text-xs text-[#737373] line-clamp-2 leading-relaxed">
                      {cred.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Tags Row */}
                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#1a1a1a] flex items-center justify-between text-xs font-sans">
                  <div className="flex flex-wrap gap-1.5">
                    {cred.hours && (
                      <span className="px-2 py-0.5 rounded-full bg-[#111111] border border-[#262626] text-[10px] text-[#A3A3A3] font-mono">
                        {cred.hours}
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-full bg-[#111111] border border-[#262626] text-[10px] text-[#A3A3A3] font-mono">
                      {cred.isBadge ? 'Badge' : 'Certificate'}
                    </span>
                  </div>

                  <span className="text-xs text-cyan-400 font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    <span>{hasFile ? 'View' : 'Pending'}</span>
                    <span className="font-mono">→</span>
                  </span>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </AnimatePresence>

    </Section>
  );
}
