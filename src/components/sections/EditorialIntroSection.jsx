import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../utils/motionVariants';

export default function EditorialIntroSection() {
  return (
    <section className="py-20 relative bg-[#000000] text-white border-t border-b border-[#262626]">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
      >
        <motion.div variants={fadeInUp} custom={0} className="flex items-center gap-2 font-mono text-xs text-white uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-white" />
          <span>PHILOSOPHY</span>
        </motion.div>

        <motion.h2 variants={fadeInUp} custom={1} className="text-3xl sm:text-5xl font-extrabold text-white max-w-5xl leading-tight font-heading">
          "I BUILD SOFTWARE AT THE INTERSECTION OF <span className="text-white">INTELLIGENT MACHINE LEARNING</span> AND <span className="text-white">MODERN WEB ARCHITECTURE</span>."
        </motion.h2>

        <motion.p variants={fadeInUp} custom={2} className="text-base sm:text-xl text-[#a3a3a3] max-w-3xl leading-relaxed font-sans font-normal">
          Passionate about converting complex data and algorithms into intuitive, human-centered digital interfaces. From training ML classifiers to crafting reactive web apps and microservices.
        </motion.p>
      </motion.div>
    </section>
  );
}
