import React, { useState, useEffect, Suspense, lazy } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import PageIntro from './components/ui/PageIntro';
import ScrollProgress from './components/ui/ScrollProgress';
import BackToTop from './components/ui/BackToTop';
import GridOverlay from './components/ui/GridOverlay';
import SmoothScroll from './components/ui/SmoothScroll';
import InterferenceSurface from './components/ui/InterferenceSurface';
import { usePointerHighlight } from './utils/usePointerHighlight';

// Lazy-load below-the-fold sections
const ProjectsSection = lazy(() => import('./components/sections/ProjectsSection'));
const AboutSection = lazy(() => import('./components/sections/AboutSection'));
const StackSection = lazy(() => import('./components/sections/StackSection'));
const TimelineSection = lazy(() => import('./components/sections/TimelineSection'));
const CertificatesSection = lazy(() => import('./components/sections/CertificatesSection'));
const ContactSection = lazy(() => import('./components/sections/ContactSection'));

// Lazy-load modal sheets
const ProjectCaseStudyModal = lazy(() => import('./components/modals/ProjectCaseStudyModal'));
const CertificateModal = lazy(() => import('./components/modals/CertificateModal'));
const ResumeModal = lazy(() => import('./components/modals/ResumeModal'));

function SectionSkeleton() {
  return (
    <div className="py-24 border-t border-border-hairline animate-pulse">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-6">
        <div className="h-4 w-28 bg-border-hairline/40 rounded-full" />
        <div className="h-10 w-80 bg-border-hairline/30 rounded-pane" />
        <div className="h-36 w-full bg-border-hairline/20 rounded-pane" />
      </div>
    </div>
  );
}

export default function App() {
  usePointerHighlight(); // Pointer highlight manager for specular glass panes

  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [gridVisible, setGridVisible] = useState(false);
  const [easterPhase, setEasterPhase] = useState(0);

  // Keyboard shortcut listener: 'G' for 12-Column Grid
  useEffect(() => {
    let keyBuffer = '';

    const handleKeyDown = (e) => {
      const target = e.target;
      const isInput =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable;

      // 'G' -> Toggle 12-Column Grid Guides
      if (!isInput && (e.key === 'g' || e.key === 'G') && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setGridVisible((prev) => !prev);
      }

      // Konami easter egg shift for thin-film phase
      if (!isInput) {
        keyBuffer += e.key.toLowerCase();
        if (keyBuffer.length > 10) keyBuffer = keyBuffer.slice(-10);
        if (keyBuffer.includes('film') || keyBuffer.includes('stone')) {
          setEasterPhase((prev) => prev + 0.35);
          keyBuffer = '';
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Dynamic document title based on scroll section
  useEffect(() => {
    const sectionTitles = {
      work: 'Work & Projects — Shlok Shah',
      about: 'About & Perspective — Shlok Shah',
      stack: 'Stack Explorer — Shlok Shah',
      journey: 'Journey & Experience — Shlok Shah',
      credentials: 'Credentials & Certifications — Shlok Shah',
      contact: 'Contact & Inquiry — Shlok Shah',
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 200) {
        document.title = 'Shlok Shah — Software Engineer & Full-Stack Developer';
        return;
      }
      const sections = ['work', 'about', 'stack', 'journey', 'credentials', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollY + window.innerHeight * 0.35) {
          document.title = sectionTitles[sections[i]] || 'Shlok Shah';
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectProject = (project) => {
    setSelectedProject(project);
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-bg-base text-ink font-sans selection:bg-accent selection:text-accent-contrast transition-colors duration-200 relative">
        
        {/* Full-screen Fragment Shader: Obsidian Thin-Film Interference */}
        <InterferenceSurface
          themeMode="dark"
          easterPhase={easterPhase}
        />

        {/* Top Glowing Scroll Progress Bar */}
        <ScrollProgress />

        {/* 12-Column Grid Guide (toggled with 'G') */}
        <GridOverlay
          isVisible={gridVisible}
          onClose={() => setGridVisible(false)}
        />

        {/* Floating Back To Top Button with Circular Progress Ring */}
        <BackToTop />

        {/* Load Intro (< 1.2s, once per session) */}
        <PageIntro />

        {/* Floating Glass Pill Navigation Bar */}
        <Navbar onOpenResume={() => setResumeModalOpen(true)} />

        {/* Main Landmark */}
        <main id="main">
          {/* Hero Section */}
          <HeroSection onOpenResume={() => setResumeModalOpen(true)} />

          {/* Work: 3 Featured + 3 Compact */}
          <Suspense fallback={<SectionSkeleton />}>
            <ProjectsSection onSelectProject={handleSelectProject} />
          </Suspense>

          {/* About: 3 First-person paragraphs + Stats */}
          <Suspense fallback={<SectionSkeleton />}>
            <AboutSection />
          </Suspense>

          {/* Stack: Interactive Stack Explorer */}
          <Suspense fallback={<SectionSkeleton />}>
            <StackSection />
          </Suspense>

          {/* Journey: Experience + Education */}
          <Suspense fallback={<SectionSkeleton />}>
            <TimelineSection />
          </Suspense>

          {/* Credentials: Shelf with category filters */}
          <Suspense fallback={<SectionSkeleton />}>
            <CertificatesSection onSelectCertificate={(c) => setSelectedCertificate(c)} />
          </Suspense>

          {/* Contact: Giant headline, email copy toast */}
          <Suspense fallback={<SectionSkeleton />}>
            <ContactSection onOpenResume={() => setResumeModalOpen(true)} />
          </Suspense>
        </main>

        {/* Footer */}
        <Footer />

        {/* Modals */}
        {selectedProject && (
          <Suspense fallback={null}>
            <ProjectCaseStudyModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          </Suspense>
        )}

        {selectedCertificate && (
          <Suspense fallback={null}>
            <CertificateModal
              certificate={selectedCertificate}
              onSelectCertificate={(c) => setSelectedCertificate(c)}
              onClose={() => setSelectedCertificate(null)}
            />
          </Suspense>
        )}

        {resumeModalOpen && (
          <Suspense fallback={null}>
            <ResumeModal onClose={() => setResumeModalOpen(false)} />
          </Suspense>
        )}

      </div>
    </SmoothScroll>
  );
}
