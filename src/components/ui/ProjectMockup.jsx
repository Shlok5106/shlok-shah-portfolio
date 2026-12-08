import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function ProjectMockup({ project, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  const terminal = project?.terminal || {
    title: `${project.title.toUpperCase()} // EXECUTION`,
    rightLabel: 'SYSTEM SPEC',
    lines: [
      { type: 'command', text: `$ run --target=${project.id}` },
      { type: 'menu', text: `[1] Architecture | [2] Telemetry | [3] Validation` },
      { type: 'executing', text: `> Executing: ${project.title}.initialize()` },
      { type: 'success', text: `>> Success: Pipeline initialized without warnings` },
      { type: 'detail', text: `>> Verified: Architecture active in production` }
    ],
    footerTags: ['SPECIFICATION', 'VERIFIED']
  };

  const { title, rightLabel, lines = [], footerTags = [] } = terminal;

  return (
    <div
      className={`border border-border-hairline bg-bg-surface p-5 sm:p-6 font-mono text-xs flex flex-col justify-between h-full rounded-control ${className}`}
    >
      {/* (1) Header: small square bullet + "TITLE // SHELL LABEL" on left, tiny label on right */}
      <div className="flex items-center justify-between border-b border-border-hairline pb-3 text-ink-muted">
        <span className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 bg-accent rounded-sm shrink-0" />
          <span className="font-semibold text-ink tracking-wide text-xs truncate">
            {title}
          </span>
        </span>
        <span className="hidden sm:inline text-[10px] text-ink-dim uppercase tracking-wider font-mono shrink-0 ml-2">
          {rightLabel}
        </span>
      </div>

      {/* (2) Terminal Body: Line-by-line reveal */}
      <div className="py-5 space-y-2.5 font-mono text-xs">
        {lines.map((line, idx) => {
          let lineContent = null;

          if (line.type === 'command') {
            lineContent = (
              <div className="text-ink font-medium flex items-center gap-1.5 flex-wrap">
                <span>{line.text}</span>
                <span className="inline-block w-2 h-3.5 bg-accent/70 animate-pulse ml-0.5" />
              </div>
            );
          } else if (line.type === 'menu') {
            lineContent = (
              <div className="text-ink-dim text-[11px] py-0.5 leading-relaxed">
                {line.text}
              </div>
            );
          } else if (line.type === 'executing') {
            lineContent = (
              <div className="text-accent leading-relaxed">
                {line.text}
              </div>
            );
          } else if (line.type === 'success') {
            lineContent = (
              <div className="text-ink bg-accent-subtle px-2 py-1 rounded border-l-2 border-accent leading-relaxed">
                {line.text}
              </div>
            );
          } else {
            lineContent = (
              <div className="text-ink-muted text-[11px] leading-relaxed">
                {line.text}
              </div>
            );
          }

          return (
            <motion.div
              key={idx}
              initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
              whileInView={shouldReduceMotion ? false : { opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.25,
                delay: shouldReduceMotion ? 0 : idx * 0.12,
                ease: 'easeOut',
              }}
            >
              {lineContent}
            </motion.div>
          );
        })}
      </div>

      {/* (4) Divider and Footer with two small uppercase tags */}
      <div className="pt-3 border-t border-border-hairline flex items-center justify-between text-[10px] uppercase tracking-wider font-mono">
        <span className="text-ink-dim truncate max-w-[50%]">
          {footerTags[0] || 'PRODUCTION'}
        </span>
        <span className="text-accent font-medium truncate max-w-[50%] text-right">
          {footerTags[1] || 'VERIFIED'}
        </span>
      </div>
    </div>
  );
}
