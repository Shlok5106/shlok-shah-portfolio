import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Section from '../primitives/Section';
import SectionHeading from '../primitives/SectionHeading';
import Tag from '../primitives/Tag';
import LinkArrow from '../primitives/LinkArrow';
import Glass from '../primitives/Glass';
import ProjectMockup from '../ui/ProjectMockup';
import { projectsData } from '../../data/projectsData';
import { fadeInUp } from '../../utils/motionVariants';

export default function ProjectsSection({ onSelectProject }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section id="work" hasTopBorder={true}>
      
      {/* Section Header */}
      <SectionHeading
        label="Work"
        title="Selected projects"
        subtitle="Production architectures and engineering prototypes with interactive terminal execution and telemetry."
      />

      {/* All Projects in Reference Two-Column Card Design */}
      <div className="space-y-12 sm:space-y-16">
        {projectsData.map((project) => (
          <motion.article
            key={project.id}
            layoutId={shouldReduceMotion ? undefined : `project-card-${project.id}`}
            variants={shouldReduceMotion ? undefined : fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="group"
          >
            <Glass
              level="2"
              prismatic={true}
              className="p-6 sm:p-10 lg:p-12 rounded-pane transition-all duration-300 hover:border-hairline-strong"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* LEFT: Info Column (6 cols on desktop, stacked on mobile) */}
                <div className="lg:col-span-6 space-y-6">
                  
                  {/* (1) Category Label with Year Pill on the Right */}
                  <div className="flex items-center justify-between font-mono text-xs text-ink-muted border-b border-border-hairline pb-4">
                    <span className="uppercase tracking-wider text-accent font-sans font-medium text-xs">
                      {project.category}
                    </span>
                    <span className="glass-1 px-2.5 py-1 rounded-pill text-[11px] text-ink-muted font-mono">
                      {project.year}
                    </span>
                  </div>

                  {/* (3) Large Title, (4) One-line Summary, (5) Muted Description */}
                  <div className="space-y-3">
                    <h3
                      onClick={() => onSelectProject(project)}
                      className="text-2xl sm:text-3xl lg:text-4xl text-ink hover:text-accent cursor-pointer transition-colors font-medium leading-tight tracking-tight"
                    >
                      {project.title}
                    </h3>
                    <p className="font-sans text-base sm:text-lg text-ink font-normal leading-relaxed">
                      {project.outcome}
                    </p>
                    <p className="font-sans text-sm text-ink-muted leading-relaxed">
                      {project.whatIDid}
                    </p>
                  </div>

                  {/* (6) Row of Rounded Mono Uppercase Tech Pills */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.stack.slice(0, 6).map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>

                  {/* (7) Bottom Row with Case Study Link and Muted Note */}
                  <div className="pt-2 flex items-center gap-6 font-sans text-xs">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="group/btn inline-flex items-center gap-2 text-accent hover:underline font-medium transition-colors"
                    >
                      <span>Case study</span>
                      <LinkArrow direction="up-right" />
                    </button>

                    <span className="text-ink-dim text-[11px]">
                      {project.result}
                    </span>
                  </div>

                </div>

                {/* RIGHT: Terminal Panel (6 cols on desktop, stacked on mobile) */}
                <div
                  onClick={() => onSelectProject(project)}
                  className="lg:col-span-6 cursor-pointer"
                >
                  <div className="transition-transform duration-300 group-hover:scale-[1.01]">
                    <ProjectMockup project={project} className="min-h-[280px]" />
                  </div>
                </div>

              </div>
            </Glass>
          </motion.article>
        ))}
      </div>

    </Section>
  );
}
