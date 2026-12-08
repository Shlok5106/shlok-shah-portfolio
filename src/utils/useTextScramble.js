import { useState, useCallback, useRef } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';

export function useTextScramble(initialText) {
  const [displayText, setDisplayText] = useState(initialText);
  const frameRef = useRef(null);

  const trigger = useCallback(() => {
    let iteration = 0;
    const maxIterations = initialText.length * 2.5;

    cancelAnimationFrame(frameRef.current);

    const step = () => {
      setDisplayText(
        initialText
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration / 2.5) {
              return initialText[index];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );

      iteration += 1;

      if (iteration <= maxIterations) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        setDisplayText(initialText);
      }
    };

    frameRef.current = requestAnimationFrame(step);
  }, [initialText]);

  return [displayText, trigger];
}
