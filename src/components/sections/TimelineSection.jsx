import React from 'react';
import Section from '../primitives/Section';
import SectionHeading from '../primitives/SectionHeading';
import Glass from '../primitives/Glass';
import Tag from '../primitives/Tag';

const journeyEntries = [
  {
    id: 'radixweb',
    role: 'MERN Stack Intern',
    institution: 'Radixweb',
    period: 'July 2026 – October 2026',
    current: false,
    location: 'Ahmedabad, India',
    description: 'Developed component-driven React interfaces, integrated client applications with REST APIs, and implemented structured CRUD workflows adhering to RESTful principles.',
    tags: ['React', 'JavaScript', 'HTML', 'CSS', 'REST APIs', 'CRUD'],
  },
  {
    id: 'pruthvi',
    role: 'Digital Marketing & Web Development Intern',
    institution: 'Pruthvi Infotech Pvt. Ltd.',
    period: 'May 2025 – June 2025',
    current: false,
    location: 'Ahmedabad, India',
    description: 'Built responsive landing pages in HTML/CSS/JavaScript, managed digital ad campaigns for computer hardware, and analyzed telemetry for impressions, CTR, and ROI via Google Analytics.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Google Analytics'],
  },
  {
    id: 'indus',
    role: 'B.Tech in Computer Science & Engineering',
    institution: 'Indus University',
    period: 'June 2023 – Expected May 2027',
    score: 'GPA 8.5 / 10',
    current: false,
    location: 'Ahmedabad, India',
    description: 'Core computer science coursework: Data Structures & Algorithms, DAA, DBMS, Operating Systems, Computer Networks, Object-Oriented Programming, Data Science, and Machine Learning basics.',
    tags: ['DSA', 'DAA', 'DBMS', 'OS', 'Networks', 'OOP'],
  },
  {
    id: 'hsc',
    role: 'Higher Secondary Certificate (HSC) — Science',
    institution: 'St. Kabir School',
    period: '2021 – 2023',
    score: '67.0%',
    isSchool: true,
    location: 'Ahmedabad, India',
    description: 'Senior secondary study in Mathematics, Physics, and Chemistry.',
    tags: ['Mathematics', 'Physics', 'Chemistry'],
  },
  {
    id: 'ssc',
    role: 'Secondary School Certificate (SSC)',
    institution: 'St. Kabir School',
    period: 'Completed 2020',
    score: '77.8%',
    isSchool: true,
    location: 'Ahmedabad, India',
    description: 'Secondary school education with distinction in Mathematics and Sciences.',
    tags: ['General Science', 'Mathematics'],
  },
];

export default function TimelineSection() {
  return (
    <Section id="journey" hasTopBorder={true}>
      
      {/* Section Header */}
      <SectionHeading
        label="Journey"
        title="Experience and education"
        subtitle="Chronological milestones combining software internship engineering and computer science academics."
      />

      {/* Vertical Timeline with Blue Glowing Nodes */}
      <div className="max-w-3xl mx-auto space-y-10 sm:space-y-12 relative pl-6 sm:pl-10 border-l border-border-hairline ml-2 sm:ml-6">
        {journeyEntries.map((item) => (
          <div key={item.id} className="relative space-y-2">
            
            {/* Glowing Blue Node */}
            <div
              className={`absolute -left-[31px] sm:-left-[47px] top-4 w-3.5 h-3.5 rounded-full border transition-all duration-300 ${
                item.current
                  ? 'border-accent bg-accent shadow-[0_0_12px_rgba(140,200,255,0.7)]'
                  : 'border-border-hairline bg-bg-base hover:border-accent hover:bg-accent/30'
              }`}
            />

            {/* Glass Container */}
            <Glass
              level={item.isSchool ? '1' : '2'}
              className={`p-5 sm:p-7 rounded-pane space-y-3 ${
                item.isSchool ? 'opacity-85 text-sm' : ''
              }`}
            >
              
              {/* Period & Score Line */}
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted border-b border-border-hairline pb-3">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-pill text-[10px] uppercase font-sans ${
                    item.current
                      ? 'bg-accent-subtle text-accent font-medium'
                      : 'glass-1 text-ink-dim'
                  }`}>
                    {item.current ? 'Current Role' : item.isSchool ? 'School' : 'Milestone'}
                  </span>
                  <span className="text-ink font-medium">{item.period}</span>
                </div>
                <span className="text-ink-dim font-sans">{item.location}</span>
              </div>

              {/* Title & Institution */}
              <div className="space-y-1">
                <h3 className={`text-ink font-medium ${item.isSchool ? 'text-lg' : 'text-xl sm:text-2xl'}`}>
                  {item.role}
                </h3>
                <div className="flex items-center gap-3 font-sans text-xs sm:text-sm text-ink-muted">
                  <span className="text-ink font-medium">{item.institution}</span>
                  {item.score && (
                    <>
                      <span className="text-border-hairline">·</span>
                      <span className="text-accent font-mono font-medium">{item.score}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-ink-muted leading-relaxed font-sans">
                {item.description}
              </p>

              {/* Tags */}
              {!item.isSchool && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              )}

            </Glass>
          </div>
        ))}
      </div>
    </Section>
  );
}
