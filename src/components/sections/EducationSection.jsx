import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Sparkles } from 'lucide-react';
import { fadeInUp, scaleIn, staggerContainer } from '../../utils/motionVariants';

export default function EducationSection() {
  return (
    <section id="education" className="py-28 relative bg-[#000000] text-white border-b border-[#262626]">
      
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10"
      >
        
        {/* Section Header */}
        <motion.div variants={fadeInUp} custom={0} className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-white uppercase tracking-widest px-3 py-1 rounded-full bg-[#0a0a0a] border border-[#262626]">
            <Sparkles className="w-3.5 h-3.5" /> ACADEMIC EDUCATION
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            EDUCATION & DEGREE
          </h2>
        </motion.div>

        {/* Primary B.Tech CSE Card */}
        <motion.div
          variants={scaleIn}
          custom={1}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#0a0a0a] hover:bg-[#111111] p-8 sm:p-12 rounded-3xl border border-[#262626] hover:border-[#404040] transition-all space-y-8 font-sans"
        >
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-[#262626] pb-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-7 h-7 text-white" />
                <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-white">
                  INDUS UNIVERSITY
                </h3>
              </div>
              <h4 className="text-sm sm:text-base font-semibold text-[#a3a3a3] font-mono">
                Bachelor of Technology (B.Tech) in Computer Science & Engineering
              </h4>
            </div>

            <div className="sm:text-right space-y-1 font-mono">
              <span className="text-3xl font-extrabold text-white font-heading block">
                8.5 / 10 GPA
              </span>
              <span className="text-xs text-[#737373] block">
                June 2023 – Expected May 2027
              </span>
            </div>
          </div>

          <p className="text-base sm:text-lg text-[#a3a3a3] max-w-4xl leading-relaxed">
            Coursework in Data Structures & Algorithms (DSA), Design & Analysis of Algorithms (DAA), Database Management Systems (DBMS), Operating Systems, Computer Networks, Object-Oriented Programming, Data Science, and Machine Learning Fundamentals.
          </p>

          <div className="pt-2 border-t border-[#262626] flex flex-wrap gap-2 font-mono text-xs text-[#a3a3a3]">
            <span className="px-3 py-1 rounded-lg bg-[#000000] border border-[#262626]">DSA & DAA</span>
            <span className="px-3 py-1 rounded-lg bg-[#000000] border border-[#262626]">DBMS & SQL</span>
            <span className="px-3 py-1 rounded-lg bg-[#000000] border border-[#262626]">Operating Systems</span>
            <span className="px-3 py-1 rounded-lg bg-[#000000] border border-[#262626]">Computer Networks</span>
            <span className="px-3 py-1 rounded-lg bg-[#000000] border border-[#262626]">OOP in C++ & Java</span>
          </div>

        </motion.div>

        {/* Secondary Schooling */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div variants={fadeInUp} custom={2} className="bg-[#0a0a0a] hover:bg-[#111111] p-6 rounded-2xl border border-[#262626] hover:border-[#404040] transition-colors space-y-2 font-sans">
            <span className="font-mono text-[10px] text-white uppercase tracking-wider font-bold">HSC (SCIENCE / TECH)</span>
            <h4 className="font-heading font-extrabold text-lg text-white">St. Kabir School</h4>
            <div className="flex items-center justify-between font-mono text-xs text-[#a3a3a3] pt-1">
              <span>March 2021 – March 2023</span>
              <span className="text-white font-bold">Percentage: 67%</span>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} custom={3} className="bg-[#0a0a0a] hover:bg-[#111111] p-6 rounded-2xl border border-[#262626] hover:border-[#404040] transition-colors space-y-2 font-sans">
            <span className="font-mono text-[10px] text-white uppercase tracking-wider font-bold">SSC (SECONDARY)</span>
            <h4 className="font-heading font-extrabold text-lg text-white">St. Kabir School</h4>
            <div className="flex items-center justify-between font-mono text-xs text-[#a3a3a3] pt-1">
              <span>April 2010 – March 2020</span>
              <span className="text-white font-bold">Percentage: 77.8%</span>
            </div>
          </motion.div>
        </div>

      </motion.div>
    </section>
  );
}
