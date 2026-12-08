import React from 'react';

export default function Tag({ children, variant = 'default', className = '' }) {
  const isAccent = variant === 'accent';
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] tracking-wider uppercase rounded-full transition-colors ${
        isAccent
          ? 'border border-accent text-accent bg-accent-subtle font-medium'
          : 'glass-1 text-ink-muted'
      } ${className}`}
    >
      {children}
    </span>
  );
}
