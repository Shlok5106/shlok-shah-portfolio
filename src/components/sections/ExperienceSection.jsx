import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { profileData } from '../../data/profileData';
import { fadeInUp, staggerContainer } from '../../utils/motionVariants';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-28 relative bg-[#000000] text-white border-b border-[#262626]">
      
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10"
      >
        
        {/* Section Header */}
        <motion.div variants={fadeInUp} custom={0} className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400 uppercase tracking-widest px-3 py-1 rounded-full bg-[#0a0a0a] border border-cyan-500/30">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> CAREER & INTERNSHIPS
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            PRACTICAL EXPERIENCE
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-12 border-l border-[#262626] max-w-5xl ml-2 sm:ml-4">
          {profileData.experience.map((item, eIdx) => (
            <motion.div
              key={item.id}
              variants={fadeInUp}
              custom={eIdx + 1}
              className="relative space-y-6"
            >
              {/* Timeline Node */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-[#000000] border-2 border-emerald-400 flex items-center justify-center shadow-[0_0_10px_rgba(52,211,153,0.5)]">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              {/* Card */}
              <div className="bg-[#0a0a0a] hover:bg-[#111111] p-8 rounded-3xl border border-[#262626] hover:border-cyan-500/40 transition-all duration-300 space-y-6 font-sans glow-cyan">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#262626] pb-6">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-white">
                        {item.company}
                      </h3>

                      {item.isCurrent && (
                        <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-950/60 text-emerald-400 border border-emerald-500/40 uppercase tracking-wider flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          CURRENT INTERNSHIP
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm font-semibold text-white font-mono flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-cyan-400" /> {item.role} <span className="text-[#a3a3a3] font-normal">({item.type})</span>
                    </h4>
                  </div>

                  <div className="text-xs text-[#a3a3a3] space-y-1 font-mono sm:text-right">
                    <p className="flex items-center sm:justify-end gap-1.5 text-white font-bold">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" /> {item.period}
                    </p>
                    <p className="flex items-center sm:justify-end gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#a3a3a3]" /> {item.location}
                    </p>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="space-y-3">
                  <span className="font-mono text-xs font-semibold text-[#a3a3a3] uppercase tracking-wider block">
                    RESPONSIBILITIES & CONTRIBUTIONS
                  </span>
                  <div className="grid grid-cols-1 gap-2.5">
                    {item.responsibilities.map((resp, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-sm text-[#a3a3a3] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#262626] font-mono text-xs">
                  {item.skillsUsed.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-[#000000] text-[#a3a3a3] border border-[#262626] hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </motion.div>
    </section>
  );
}
