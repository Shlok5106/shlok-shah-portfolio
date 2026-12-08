import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTextScramble } from '../../utils/useTextScramble';

const navItems = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'credentials', label: 'Credentials', href: '#credentials' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResume }) {
  const [activeSection, setActiveSection] = useState('work');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localTime, setLocalTime] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [brandText, triggerBrandScramble] = useTextScramble('Shlok Shah');

  // Live India Standard Time ticker
  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setLocalTime(`${timeStr} IST`);
      } catch {
        setLocalTime('21:30 IST');
      }
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Track scroll depth and active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 40);

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;
      setScrollProgress(progress);

      // Section intersection detection
      const sections = navItems.map((item) => document.getElementById(item.id)).filter(Boolean);
      const scrollCenter = scrollY + window.innerHeight * 0.35;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i];
        if (el.offsetTop <= scrollCenter) {
          setActiveSection(el.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none transition-all duration-300">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          
          {/* Brand Mark: Bold, unmissable with enlarged avatar badge and rotating accent ring */}
          <div className="pointer-events-auto shrink-0">
            <a
              href="#main-content"
              onMouseEnter={triggerBrandScramble}
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="glass-panel group px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl flex items-center gap-2.5 sm:gap-3 text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              aria-label="Shlok Shah — Back to top"
            >
              {/* Avatar Badge: enlarged w-10 h-10 sm:w-11 sm:h-11 */}
              <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full p-[2px] bg-gradient-to-tr from-[#262626] via-[#404040] to-cyan-500/40 group-hover:from-cyan-500 group-hover:to-indigo-500 transition-all duration-500 shrink-0">
                <div className="w-full h-full rounded-full bg-[#0a0a0a] flex items-center justify-center border border-[#262626] overflow-hidden group-hover:scale-95 transition-transform duration-300">
                  <span className="font-extrabold text-xs sm:text-sm text-white tracking-wider group-hover:text-cyan-400 transition-colors">
                    SS
                  </span>
                </div>
                {/* Rotating accent orbit ring on hover */}
                <div className="absolute inset-0 rounded-full border border-dashed border-cyan-400/50 opacity-0 group-hover:opacity-100 group-hover:rotate-180 transition-all duration-700 pointer-events-none" />
              </div>

              {/* Brand Typography */}
              <div className="flex flex-col text-left">
                <span className="font-extrabold text-base sm:text-lg lg:text-xl tracking-wider text-white uppercase group-hover:text-cyan-300 transition-colors leading-none drop-shadow-[0_0_10px_rgba(255,255,255,0.18)]">
                  {brandText || 'SHLOK SHAH'}
                </span>
                <span className="text-[11px] text-[#A3A3A3] font-normal tracking-normal pt-1 leading-none">
                  B.Tech CSE Student
                </span>
              </div>
            </a>
          </div>

          {/* Center Floating Glass Island (Desktop) */}
          <div className="pointer-events-auto hidden md:block relative">
            <nav
              className={`glass-panel rounded-full px-2 py-1 flex items-center gap-1 transition-all duration-300 border border-[#262626] ${
                isScrolled ? 'h-9 shadow-lg' : 'h-10'
              }`}
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`relative px-3.5 py-1 font-sans text-xs sm:text-sm font-medium transition-colors select-none ${
                      isActive ? 'text-white font-semibold' : 'text-[#A3A3A3] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 bg-[#262626] rounded-full -z-10 border border-[#404040]"
                      />
                    )}
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Scroll-progress line under nav in accent blue */}
            <div className="absolute -bottom-1.5 left-4 right-4 h-[2px] bg-[#262626] rounded-full overflow-hidden pointer-events-none">
              <div
                className="h-full bg-cyan-400 transition-all duration-150"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
          </div>

          {/* Right Island: Time & Resume Action */}
          <div className="pointer-events-auto flex items-center gap-2.5 shrink-0">
            {/* Live IST clock */}
            <div className="hidden lg:flex items-center glass-panel h-10 px-3.5 rounded-full font-mono text-[11px] text-[#A3A3A3] select-none border border-[#262626]">
              <span>{localTime || 'LIVE IST'}</span>
            </div>

            {/* Direct Resume Button */}
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1.5 glass-panel h-10 px-4 rounded-full text-xs text-white hover:text-cyan-400 border border-[#262626] hover:border-[#404040] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 font-medium"
            >
              <span>Resume</span>
              <span className="text-[#737373]">↗</span>
            </button>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden glass-panel w-10 h-10 rounded-full flex items-center justify-center text-white border border-[#262626] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileMenuOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                ) : (
                  <path d="M4 8h16M4 16h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-50 md:hidden glass-3 rounded-pane p-6 text-ink space-y-4"
          >
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`px-3 py-2 rounded-control font-sans text-base transition-colors ${
                    activeSection === item.id ? 'bg-accent text-accent-contrast' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="pt-4 border-t border-border-hairline flex items-center justify-between text-xs text-ink-muted">
              <span className="font-mono">{localTime}</span>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="text-accent underline font-sans"
              >
                View Resume (PDF)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
