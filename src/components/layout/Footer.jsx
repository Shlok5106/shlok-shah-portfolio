import React from 'react';
import Container from '../primitives/Container';
import { profileData } from '../../data/profileData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#262626] bg-[#000000] py-12 text-[#A3A3A3] font-sans text-xs">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#0a0a0a] border border-[#262626] flex items-center justify-center text-[11px] font-extrabold text-white">
              SS
            </div>
            <div className="flex flex-col text-left">
              <span className="text-white font-extrabold tracking-wide uppercase text-sm">
                {profileData.name}
              </span>
              <span className="text-[11px] text-[#737373]">
                B.Tech CSE Student · Radixweb Intern · &copy; {new Date().getFullYear()}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs">
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A3A3A3] hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A3A3A3] hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-white font-medium"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <span className="font-mono">↑</span>
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
