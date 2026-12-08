import React, { useRef, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function HeroCanvas({ activeTheme, className = '' }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let isVisible = true;
    let width = 0;
    let height = 0;

    // Mouse coordinates with smooth lerp
    let mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false };

    // Get theme colors from CSS variables
    const getThemeColors = () => {
      const isDark = activeTheme === 'dark';
      return {
        line: isDark ? 'rgba(236, 235, 231, 0.08)' : 'rgba(18, 18, 20, 0.08)',
        node: isDark ? 'rgba(236, 235, 231, 0.25)' : 'rgba(18, 18, 20, 0.25)',
        accent: isDark ? '#FF5520' : '#E03E0C',
        accentGlow: isDark ? 'rgba(255, 85, 32, 0.18)' : 'rgba(224, 62, 12, 0.18)',
      };
    };

    let colors = getThemeColors();

    // Generate grid points
    const spacing = 44;
    let points = [];

    const resize = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      // Re-populate lattice
      points = [];
      const cols = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const isAnchor = (r * cols + c) % 19 === 0;
          points.push({
            baseX: c * spacing - spacing / 2,
            baseY: r * spacing - spacing / 2,
            x: c * spacing - spacing / 2,
            y: r * spacing - spacing / 2,
            vx: 0,
            vy: 0,
            isAnchor,
          });
        }
      }
    };

    resize();
    window.addEventListener('resize', resize);

    // Track mouse
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Pause when offscreen or tab hidden
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(canvas);

    const handleVisibilityChange = () => {
      isVisible = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Render loop
    let tick = 0;
    const render = () => {
      if (isVisible) {
        tick += 0.02;
        colors = getThemeColors();

        // Smooth mouse lerp
        mouse.x += (mouse.targetX - mouse.x) * 0.12;
        mouse.y += (mouse.targetY - mouse.y) * 0.12;

        ctx.clearRect(0, 0, width, height);

        // Update points
        const cols = Math.ceil(width / spacing) + 2;
        const rows = Math.ceil(height / spacing) + 2;

        for (let i = 0; i < points.length; i++) {
          const p = points[i];

          // Distance to mouse
          const dx = mouse.x - p.baseX;
          const dy = mouse.y - p.baseY;
          const dist = Math.hypot(dx, dy);
          const maxDist = 140;

          if (dist < maxDist && mouse.active) {
            const force = (1 - dist / maxDist) * 18;
            const angle = Math.atan2(dy, dx);
            p.vx -= Math.cos(angle) * force * 0.15;
            p.vy -= Math.sin(angle) * force * 0.15;
          }

          // Subtle ambient wave oscillation
          const wave = Math.sin(tick + (p.baseX + p.baseY) * 0.015) * 1.5;

          // Spring back to base position
          p.vx += (p.baseX - p.x) * 0.1;
          p.vy += (p.baseY + wave - p.y) * 0.1;
          p.vx *= 0.78;
          p.vy *= 0.78;

          p.x += p.vx;
          p.y += p.vy;
        }

        // Draw horizontal & vertical lattice lines
        ctx.lineWidth = 1;
        ctx.strokeStyle = colors.line;
        ctx.beginPath();

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c;
            const p = points[idx];
            if (!p) continue;

            // Connect horizontal neighbor
            if (c < cols - 1) {
              const right = points[idx + 1];
              if (right) {
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(right.x, right.y);
              }
            }

            // Connect vertical neighbor
            if (r < rows - 1) {
              const bottom = points[idx + cols];
              if (bottom) {
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(bottom.x, bottom.y);
              }
            }
          }
        }
        ctx.stroke();

        // Draw node markers & accent telemetry points
        for (let i = 0; i < points.length; i++) {
          const p = points[i];
          const distToMouse = Math.hypot(mouse.x - p.x, mouse.y - p.y);

          if (distToMouse < 90 && mouse.active) {
            // Illuminated node near mouse
            ctx.fillStyle = colors.accent;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.isAnchor) {
            // Anchor datum mark
            ctx.fillStyle = colors.node;
            ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [activeTheme, shouldReduceMotion]);

  if (shouldReduceMotion) {
    // Static Blueprint SVG fallback for reduced motion
    return (
      <div ref={containerRef} className={`w-full h-full relative overflow-hidden pointer-events-none opacity-40 ${className}`}>
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="static-blueprint" width="44" height="44" patternUnits="userSpaceOnUse">
              <path d="M 44 0 L 0 0 0 44" fill="none" stroke="currentColor" strokeWidth="1" className="text-hairline" />
              <rect x="0" y="0" width="2" height="2" fill="currentColor" className="text-accent" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#static-blueprint)" />
        </svg>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`w-full h-full relative overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="w-full h-full block"
      />
    </div>
  );
}
