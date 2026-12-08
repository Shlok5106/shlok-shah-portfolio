import React, { useState, useEffect, useRef } from 'react';
import Section from '../primitives/Section';
import SectionHeading from '../primitives/SectionHeading';
import Glass from '../primitives/Glass';
import ScrollTextReveal from '../ui/ScrollTextReveal';

function CountUp({ target, decimal = false, duration = 1200 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    const start = performance.now();
    const frame = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const current = progress * target;
      setVal(current);
      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    };
    requestAnimationFrame(frame);
  }, [started, target, duration]);

  return (
    <span ref={ref}>
      {decimal ? val.toFixed(1) : Math.floor(val)}
    </span>
  );
}

export default function AboutSection() {
  return (
    <Section id="about" hasTopBorder={true}>
      
      {/* Section Header */}
      <SectionHeading
        label="About"
        title="Background and perspective"
        subtitle="Undergraduate computer science student and software intern building systems from first principles."
      />

      <div className="max-w-4xl space-y-10">
        
        {/* Three First-Person Paragraphs */}
        <div className="space-y-6 text-base sm:text-lg text-ink-muted leading-relaxed font-sans">
          {/* Paragraph 1: Word-by-word scroll text illumination */}
          <ScrollTextReveal
            text="I am a Computer Science & Engineering student at Indus University (GPA 8.5, graduating May 2027) who likes building things that work end to end."
            className="text-lg sm:text-2xl font-normal text-ink leading-relaxed"
          />

          {/* Paragraph 2 */}
          <p>
            I recently completed a 3-month <strong className="text-ink font-medium">MERN internship at Radixweb</strong>, building React interfaces, connecting REST APIs and doing CRUD with databases.
          </p>

          {/* Paragraph 3 */}
          <p>
            Outside work, I have built machine learning pipelines, financial intelligence dashboards, embedded IoT circuits, Android apps, and modular Python tools. You can inspect the implementation details and architecture notes in the Work section above.
          </p>
        </div>

        {/* Highlighted Stats Counting Up Once When Visible */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 font-sans">
          <Glass level="1" className="p-6 rounded-pane text-center space-y-1.5 border border-[#262626]">
            <span className="text-xs text-ink-muted block uppercase tracking-wider font-mono">GPA Score</span>
            <span className="text-3xl sm:text-4xl text-accent font-medium font-serif block">
              <CountUp target={8.5} decimal={true} />
            </span>
            <span className="text-xs text-ink-dim block font-sans">Indus University</span>
          </Glass>

          <Glass level="1" className="p-6 rounded-pane text-center space-y-1.5 border border-[#262626]">
            <span className="text-xs text-ink-muted block uppercase tracking-wider font-mono">Shipped Projects</span>
            <span className="text-3xl sm:text-4xl text-accent font-medium font-serif block">
              <CountUp target={6} />
            </span>
            <span className="text-xs text-ink-dim block font-sans">Web, ML &amp; IoT</span>
          </Glass>

          <Glass level="1" className="p-6 rounded-pane text-center space-y-1.5 border border-[#262626]">
            <span className="text-xs text-ink-muted block uppercase tracking-wider font-mono">Credentials</span>
            <span className="text-3xl sm:text-4xl text-accent font-medium font-serif block">
              <CountUp target={9} />
            </span>
            <span className="text-xs text-ink-dim block font-sans">Accredited &amp; Verified</span>
          </Glass>
        </div>

      </div>
    </Section>
  );
}
