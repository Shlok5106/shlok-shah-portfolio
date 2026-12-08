import React from 'react';

export default function GridOverlay({ isVisible, onClose }) {
  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9990] select-none"
      aria-hidden="true"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-full">
        <div className="grid grid-cols-12 gap-4 sm:gap-6 h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="h-full border-x border-dashed border-accent/20 bg-accent/[0.015] flex flex-col justify-between py-4"
            >
              <span className="font-mono text-[9px] text-accent/60 pl-1">
                COL_{String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-mono text-[9px] text-accent/40 pl-1">
                8.33%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating HUD status indicator */}
      <div className="fixed bottom-4 right-4 pointer-events-auto bg-bg-raised border border-accent text-accent font-mono text-[11px] px-3 py-1.5 rounded-control shadow-lg flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span>12-COL GRID ACTIVE (PRESS &apos;G&apos; TO DISMISS)</span>
        <button
          onClick={onClose}
          className="ml-2 hover:text-ink transition-colors"
          aria-label="Dismiss grid"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
