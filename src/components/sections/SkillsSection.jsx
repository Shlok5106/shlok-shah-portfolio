import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, Terminal, Cpu, Database, Server, Globe, FileCode, 
  Layers, BarChart3, LineChart, Sparkles, 
  Brain, Lock, Network, Binary
} from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../utils/motionVariants';

const skillCategories = [
  {
    id: "languages",
    title: "LANGUAGES",
    accent: "#10b981",
    accentClass: "text-emerald-400",
    dotClass: "bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]",
    hoverBorder: "hover:border-emerald-500/50 hover:bg-emerald-950/20",
    skills: [
      { name: "PYTHON", icon: Terminal },
      { name: "JAVASCRIPT", icon: FileCode },
      { name: "C++", icon: Code2 },
      { name: "JAVA", icon: Binary },
      { name: "C", icon: Cpu },
      { name: "SQL", icon: Database }
    ]
  },
  {
    id: "web",
    title: "WEB DEVELOPMENT",
    accent: "#06b6d4",
    accentClass: "text-cyan-400",
    dotClass: "bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]",
    hoverBorder: "hover:border-cyan-500/50 hover:bg-cyan-950/20",
    skills: [
      { name: "REACT", icon: Globe },
      { name: "JAVASCRIPT", icon: FileCode },
      { name: "HTML", icon: Code2 },
      { name: "CSS", icon: Layers },
      { name: "PHP", icon: Server }
    ]
  },
  {
    id: "coreCS",
    title: "CORE COMPUTER SCIENCE",
    accent: "#8b5cf6",
    accentClass: "text-violet-400",
    dotClass: "bg-violet-400 shadow-[0_0_8px_rgba(139,92,246,0.8)]",
    hoverBorder: "hover:border-violet-500/50 hover:bg-violet-950/20",
    skills: [
      { name: "DSA", icon: Binary },
      { name: "DAA", icon: Brain },
      { name: "DBMS", icon: Database },
      { name: "OPERATING SYSTEMS", icon: Cpu },
      { name: "COMPUTER NETWORKS", icon: Network },
      { name: "COA", icon: Layers }
    ]
  },
  {
    id: "dataAnalytics",
    title: "DATA & ANALYTICS",
    accent: "#f59e0b",
    accentClass: "text-amber-400",
    dotClass: "bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)]",
    hoverBorder: "hover:border-amber-500/50 hover:bg-amber-950/20",
    skills: [
      { name: "DATA SCIENCE", icon: Brain },
      { name: "DATA ANALYSIS", icon: LineChart },
      { name: "POWER BI", icon: BarChart3 }
    ]
  },
  {
    id: "other",
    title: "OTHER COMPETENCIES",
    accent: "#6366f1",
    accentClass: "text-indigo-400",
    dotClass: "bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.8)]",
    hoverBorder: "hover:border-indigo-500/50 hover:bg-indigo-950/20",
    skills: [
      { name: "OOP", icon: Code2 },
      { name: "CRYPTOGRAPHY", icon: Lock },
      { name: "DISTRIBUTED SYSTEMS", icon: Network },
      { name: "NETWORK SYSTEMS", icon: Server }
    ]
  }
];

export default function SkillsSection() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section id="skills" className="py-28 relative bg-[#000000] text-white border-b border-[#262626] overflow-hidden">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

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
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> TECHNICAL SKILL CLOUD
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            TECHNOLOGY WALL & COMPETENCIES
          </h2>
        </motion.div>

        {/* Technology Categories Wall */}
        <div className="space-y-12" onMouseLeave={() => setHoveredSkill(null)}>
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.id}
              variants={fadeInUp}
              custom={catIdx + 1}
              className="space-y-4"
            >
              
              {/* Category Header with Indicator Dot and Animated Line */}
              <div className="flex items-center gap-3 font-mono text-xs font-bold tracking-widest text-[#a3a3a3]">
                <span className={`w-2 h-2 rounded-full ${cat.dotClass}`} />
                <span className="text-white">{cat.title}</span>
                <div className="flex-1 h-[1px] bg-gradient-to-r from-[#262626] to-transparent" />
              </div>

              {/* Skill Cloud Chips Container */}
              <div className="flex flex-wrap gap-3 pt-1 font-sans">
                {cat.skills.map((skill) => {
                  const skillKey = `${cat.id}-${skill.name}`;
                  const IconComp = skill.icon;
                  const isHovered = hoveredSkill === skillKey;
                  const isDimmed = hoveredSkill !== null && !isHovered;

                  return (
                    <motion.div
                      key={skillKey}
                      onMouseEnter={() => setHoveredSkill(skillKey)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      whileHover={{ y: -4, scale: 1.03 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        opacity: isDimmed ? 0.35 : 1
                      }}
                      className={`px-4 py-3 rounded-2xl border border-[#262626] bg-[#0a0a0a] flex items-center gap-2.5 cursor-pointer transition-all duration-300 group ${cat.hoverBorder}`}
                    >
                      <div className={`transition-colors duration-200 text-[#a3a3a3] group-hover:${cat.accentClass}`}>
                        <IconComp className="w-4 h-4" />
                      </div>

                      <span className={`font-mono text-xs font-bold tracking-wide transition-colors text-[#a3a3a3] group-hover:${cat.accentClass}`}>
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

            </motion.div>
          ))}
        </div>

      </motion.div>
    </section>
  );
}
