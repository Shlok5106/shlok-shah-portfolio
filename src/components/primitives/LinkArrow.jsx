import React from 'react';

export default function LinkArrow({ className = 'w-3.5 h-3.5', direction = 'up-right' }) {
  if (direction === 'right') {
    return (
      <svg
        className={`arrow-slide shrink-0 ${className}`}
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    );
  }

  return (
    <svg
      className={`arrow-slide shrink-0 ${className}`}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12L12 4M6 4h6v6" />
    </svg>
  );
}
