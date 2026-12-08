import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Download, Sparkles, ArrowRight } from 'lucide-react';
import { RESUME_URL } from '../../data/profileData';
import { fadeInUp, staggerContainer } from '../../utils/motionVariants';

export default function ResumeSection({ onOpenResumeModal }) {
  return (
    <section id="resume" className="py-28 relative bg-[#000000] text-white border-b border-[#262626]">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        
        <div className="bg-[#0a0a0a] rounded-3xl p-8 sm:p-14 border border-[#262626] relative overflow-hidden transition-all duration-300">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 font-sans">
            
            <motion.div variants={fadeInUp} custom={0} className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-white uppercase tracking-widest px-3 py-1 rounded-full bg-[#111111] border border-[#262626]">
                <Sparkles className="w-3.5 h-3.5" /> BUILDING · LEARNING · CREATING
              </div>
              
              <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
                Want to know more about my journey?
              </h2>

              <p className="text-[#a3a3a3] text-base max-w-2xl leading-relaxed">
                Review Shlok Shah's complete resume detailing B.Tech Computer Science & Engineering academic achievements, Radixweb MERN internship, Pruthvi Infotech web projects, and AI/ML project case studies.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} custom={1} className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 font-sans text-sm">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenResumeModal}
                className="w-full py-4 px-6 rounded-2xl bg-accent text-accent-contrast hover:bg-accent-hover flex items-center justify-center gap-2 font-bold transition-colors shadow-[0_0_20px_rgba(140,200,255,0.25)]"
              >
                <Eye className="w-4 h-4" />
                <span>View Interactive Resume</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={RESUME_URL}
                download="Shlok_Shah_Resume.pdf"
                className="w-full py-4 px-6 rounded-2xl bg-[#0a0a0a] text-white border border-[#262626] hover:bg-[#111111] hover:border-[#404040] flex items-center justify-center gap-2 font-mono text-xs font-bold transition-colors"
              >
                <Download className="w-4 h-4 text-white" />
                <span>Download PDF Resume</span>
              </motion.a>
            </motion.div>

          </div>

        </div>

      </motion.div>
    </section>
  );
}
