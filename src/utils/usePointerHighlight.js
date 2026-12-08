import { useEffect } from 'react';

export function usePointerHighlight() {
  useEffect(() => {
    let ticking = false;

    const handlePointerMove = (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
          document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);

          // Relative cursor tracking for spotlight cards
          const target = e.target;
          if (target && target.closest) {
            const card = target.closest('.spotlight-card, [data-spotlight]');
            if (card) {
              const rect = card.getBoundingClientRect();
              card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
              card.style.setProperty('--my', `${e.clientY - rect.top}px`);
            }
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);
}
