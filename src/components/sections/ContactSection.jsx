import React, { useState } from 'react';
import Section from '../primitives/Section';
import SectionHeading from '../primitives/SectionHeading';
import LinkArrow from '../primitives/LinkArrow';
import Glass from '../primitives/Glass';
import { profileData } from '../../data/profileData';

export default function ContactSection({ onOpenResume }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  return (
    <Section id="contact" hasTopBorder={true}>
      
      {/* Section Header */}
      <SectionHeading
        label="Contact"
        title="Get in touch"
        subtitle="Actively exploring software engineering opportunities and developer internships in India."
      />

      <div className="space-y-12 max-w-4xl">
        
        {/* Giant Headline */}
        <div className="space-y-4 border-b border-border-hairline pb-10">
          <h3 className="text-4xl sm:text-6xl text-ink font-light tracking-tight leading-tight">
            Let&apos;s build <span className="font-serif italic font-normal text-accent">something</span>.
          </h3>
          <p className="font-sans text-lg sm:text-xl text-ink-muted leading-relaxed max-w-2xl">
            Whether you want to discuss a software engineering role, an internship in India, or technical collaboration—my inbox is open.
          </p>
        </div>

        {/* Primary Contact Pane */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-8 space-y-6">
            <Glass level="2" className="p-8 rounded-pane space-y-6">
              <div className="space-y-2">
                <span className="text-xs text-ink-muted uppercase tracking-wider font-sans block">
                  Direct Email
                </span>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <a
                    href={`mailto:${profileData.email}`}
                    className="text-2xl sm:text-3xl text-ink hover:text-accent font-medium transition-colors"
                  >
                    {profileData.email}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-glass text-xs shrink-0 self-start sm:self-auto"
                    aria-label="Copy email address to clipboard"
                  >
                    {copiedEmail ? 'Copied ✓' : 'Copy email'}
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-border-hairline flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted font-sans">
                <span>{profileData.location}</span>
                <span>{profileData.availability}</span>
              </div>
            </Glass>

            {/* Social & Resume Links */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass text-sm flex items-center gap-2"
              >
                <span>GitHub</span>
                <LinkArrow direction="up-right" />
              </a>

              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass text-sm flex items-center gap-2"
              >
                <span>LinkedIn</span>
                <LinkArrow direction="up-right" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="btn-glass text-sm flex items-center gap-2 text-accent"
              >
                <span>Resume (PDF)</span>
                <LinkArrow direction="up-right" />
              </button>
            </div>
          </div>

          {/* Secondary Details (Phone & Location) */}
          <div className="md:col-span-4 space-y-4">
            <Glass level="1" className="p-6 rounded-pane space-y-4 text-xs font-sans">
              <div>
                <span className="text-ink-dim block mb-1">Telephone</span>
                <a
                  href={profileData.socials.phone}
                  className="text-ink hover:text-accent font-mono transition-colors"
                >
                  {profileData.phone}
                </a>
              </div>

              <div className="pt-3 border-t border-border-hairline">
                <span className="text-ink-dim block mb-1">Timezone</span>
                <span className="text-ink font-mono">{profileData.timezone}</span>
              </div>

              <div className="pt-3 border-t border-border-hairline">
                <span className="text-ink-dim block mb-1">Current Status</span>
                <span className="text-accent font-medium">Open to internships &amp; full-time offers</span>
              </div>
            </Glass>
          </div>

        </div>

      </div>

      {/* Copy-Email Toast Notification */}
      {copiedEmail && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass-3 px-5 py-2.5 rounded-pill text-xs text-ink shadow-lg font-sans border border-accent/40"
        >
          Email copied to clipboard: {profileData.email}
        </div>
      )}
    </Section>
  );
}
