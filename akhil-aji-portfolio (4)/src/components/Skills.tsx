import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, Code2, Palette, Braces, Atom, Compass, Terminal, 
  Image, Figma, Brush, Sparkles, FolderHeart, Clapperboard, 
  BrainCircuit, UserCheck, Wind, Scissors, Workflow, Zap, 
  Crop, Youtube, Award, Laptop, BarChart3, ChevronRight 
} from 'lucide-react';
import { SKILLS_DATA } from '../data';
import { Skill, SkillCategoryType } from '../types';

export default function Skills() {
  const [activeTab, setActiveTab] = useState<SkillCategoryType>('Technical Expertise');
  const [hoveredSkill, setHoveredSkill] = useState<null | string>(null);

  const categories: { id: SkillCategoryType; label: string; icon: ReactNode; summary: string }[] = [
    { 
      id: 'Technical Expertise', 
      label: 'Technical Expertise', 
      icon: <Laptop className="w-4 h-4" />,
      summary: 'Enterprise systems inside Spring Boot, robust classic server-side JSF, and core web frameworks with HTML, CSS, & Javascript.' 
    },
    { 
      id: 'Creative & Design Tools', 
      label: 'Creative & Design', 
      icon: <Palette className="w-4 h-4" />,
      summary: 'Layouts, vector graphics, high-fidelity landing screen templates, and branding constructed across Figma, Canva, Picsart, & Photoshop.' 
    },
    { 
      id: 'AI Video Tools', 
      label: 'AI Video Tools', 
      icon: <Sparkles className="w-4 h-4" />,
      summary: 'Directing cinematic shorts and high-retention video assets utilizing text/image-to-video diffusion and generator engines.' 
    },
    { 
      id: 'Video Editing Software', 
      label: 'Video Editors', 
      icon: <Scissors className="w-4 h-4" />,
      summary: 'Post-production flows, precise multi-track mobile/desktop editing, speed ramping, and timing overlays.' 
    },
    { 
      id: 'Social Media & Analytics', 
      label: 'Media Analytics', 
      icon: <BarChart3 className="w-4 h-4" />,
      summary: 'Measuring YouTube CTR metrics, keyword SEO, audience retention structures, and modern content delivery frameworks.' 
    }
  ];

  const currentSkills = SKILLS_DATA.filter(s => s.category === activeTab);

  // Dynamic Average calculation
  const averageProficiency = Math.round(
    currentSkills.reduce((acc, s) => acc + s.level, 0) / (currentSkills.length || 1)
  );

  // Render official brand representation designs inside CSS blocks
  const renderExactLogo = (name: string) => {
    switch (name) {
      case 'Spring Boot':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-emerald-950/40 border border-emerald-500/35 rounded-xl overflow-hidden shadow-emerald-950/20 shadow-lg group-hover:border-emerald-400 group-hover:bg-emerald-950/60 transition-all duration-300">
            <div className="absolute inset-0 bg-emerald-500/5 group-hover:bg-emerald-500/10 transition-colors" />
            <motion.div 
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative text-emerald-400"
            >
              <Cpu className="w-5.5 h-5.5" />
            </motion.div>
            <div className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
        );
      case 'HTML':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-orange-950/40 border border-orange-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-orange-400 group-hover:bg-orange-950/60 transition-all duration-300">
            <div className="absolute inset-0 bg-orange-500/5" />
            <motion.div 
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
              className="flex flex-col items-center justify-center text-orange-400"
            >
              <Code2 className="w-5 h-5" />
              <span className="text-[7px] font-mono font-bold leading-none -mt-0.5">H5</span>
            </motion.div>
          </div>
        );
      case 'CSS':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-blue-950/40 border border-blue-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-blue-400 group-hover:bg-blue-950/60 transition-all duration-300">
            <div className="absolute inset-0 bg-blue-500/5" />
            <motion.div 
              animate={{ y: [0, -1.5, 1.5, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="flex flex-col items-center justify-center text-blue-400"
            >
              <Palette className="w-5 h-5" />
              <span className="text-[7px] font-mono font-bold leading-none -mt-0.5">C3</span>
            </motion.div>
          </div>
        );
      case 'JavaScript':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-neutral-900 border border-yellow-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-yellow-400 group-hover:bg-neutral-850 transition-all duration-300">
            <div className="absolute inset-0 bg-yellow-500/5" />
            <motion.div 
              whileHover={{ scale: 1.12 }}
              className="bg-yellow-400 text-neutral-950 font-sans font-black text-xs px-1 py-0.5 rounded shadow-sm relative z-10"
            >
              JS
            </motion.div>
          </div>
        );
      case 'JSF':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-red-950/40 border border-red-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-red-400 group-hover:bg-red-950/60 transition-all duration-300">
            <div className="absolute inset-0 bg-red-500/5" />
            <motion.div 
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
              className="text-red-400"
            >
              <Atom className="w-5.5 h-5.5" />
            </motion.div>
            <span className="absolute text-[7px] text-white font-mono font-black">JSF</span>
          </div>
        );
      case 'Eclipse IDE':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-indigo-950/40 border border-indigo-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-indigo-400 group-hover:bg-indigo-950/60 transition-all duration-300">
            <div className="absolute inset-0 bg-indigo-500/5" />
            <div className="absolute inset-1.5 rounded-full border border-indigo-400/20 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
              >
                <Compass className="w-4 h-4 text-indigo-400" />
              </motion.div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-[1.5px] bg-yellow-400" />
          </div>
        );
      case 'VS Code':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-sky-950/40 border border-sky-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-sky-400 group-hover:bg-sky-950/60 transition-all duration-300">
            <div className="absolute inset-0 bg-sky-500/5" />
            <motion.div 
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="text-sky-405"
            >
              <Terminal className="w-5.5 h-5.5 text-sky-405" />
            </motion.div>
          </div>
        );
      case 'Canva':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-gradient-to-br from-teal-950 to-indigo-950 border border-teal-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-teal-400 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/10 via-indigo-500/10 to-transparent" />
            <motion.span 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="text-white font-sans font-black text-xs italic tracking-widest relative z-10"
            >
              C
            </motion.span>
          </div>
        );
      case 'Figma':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-neutral-950 border border-pink-500/25 rounded-xl overflow-hidden shadow-lg group-hover:border-pink-500/50 transition-all duration-300">
            <div className="flex flex-col gap-[0.5px]">
              <div className="flex gap-[0.5px]">
                <div className="w-2 h-2 rounded-l-full bg-orange-500" />
                <div className="w-2 h-2 rounded-r-full bg-red-400" />
              </div>
              <div className="flex gap-[0.5px]">
                <div className="w-2 h-2 rounded-l-full bg-purple-500" />
                <div className="w-2 h-2 rounded-full bg-purple-500" />
              </div>
              <div className="flex gap-[0.5px]">
                <div className="w-2 h-2 rounded-l-full rounded-b-full bg-blue-550" />
                <div className="w-2 h-2 rounded-r-full bg-emerald-500" />
              </div>
            </div>
          </div>
        );
      case 'Adobe Photoshop':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-sky-950 border border-blue-500/55 rounded-xl overflow-hidden shadow-lg group-hover:border-blue-400 transition-all duration-300">
            <div className="absolute inset-[1px] bg-[#020d1f] rounded-[10px] flex items-center justify-center">
              <span className="text-sky-400 font-sans font-bold text-sm tracking-tighter">Ps</span>
            </div>
          </div>
        );
      case 'Picsart':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-gradient-to-tr from-indigo-900 via-pink-905 to-cyan-900 border border-pink-550/20 rounded-xl overflow-hidden shadow-lg group-hover:border-pink-500/50 transition-all duration-300">
            <div className="absolute inset-0 bg-neutral-950/70" />
            <motion.span 
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-405 font-mono font-extrabold text-sm relative z-10"
            >
              P
            </motion.span>
          </div>
        );
      case 'Filmora':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-rose-950/40 border border-rose-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-rose-400 group-hover:bg-rose-950/60 transition-all duration-300">
            <div className="absolute inset-0 bg-rose-500/5" />
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="text-rose-400"
            >
              <FolderHeart className="w-5.5 h-5.5" />
            </motion.div>
          </div>
        );
      case 'InVideo AI':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-amber-950/40 border border-amber-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-amber-400 group-hover:bg-amber-950/60 transition-all duration-300">
            <div className="absolute inset-0 bg-amber-500/5" />
            <div className="flex flex-col items-center">
              <Clapperboard className="w-4.5 h-4.5 text-amber-400" />
              <span className="text-[6.5px] font-mono font-black text-white -mt-0.5 tracking-tighter">IV AI</span>
            </div>
          </div>
        );
      case 'Leonardo AI':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-orange-950/40 border border-orange-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-orange-400 group-hover:bg-orange-950/60 transition-all duration-300">
            <div className="absolute inset-0 bg-orange-500/5" />
            <motion.div 
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
              className="text-orange-400"
            >
              <BrainCircuit className="w-5 h-5" />
            </motion.div>
            <span className="absolute text-[7px] text-white font-mono font-bold tracking-tighter">LEO</span>
          </div>
        );
      case 'HeyGen':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-green-950/40 border border-green-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-green-400 group-hover:bg-green-950/60 transition-all duration-300">
            <div className="absolute inset-0 bg-green-500/5" />
            <div className="flex flex-col items-center justify-center">
              <UserCheck className="w-4.5 h-4.5 text-green-400 animate-pulse" />
              <span className="text-[6.5px] font-mono font-bold text-white tracking-widest leading-none">HEY</span>
            </div>
          </div>
        );
      case 'Runway AI':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-neutral-905 border border-fuchsia-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-fuchsia-400 transition-all duration-300">
            <div className="absolute inset-0 bg-fuchsia-500/5" />
            <motion.div 
              animate={{ x: [0, 1.5, -1.5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="flex flex-col items-center"
            >
              <Wind className="w-4.5 h-4.5 text-fuchsia-400" />
              <span className="text-[6.5px] font-mono font-black text-white leading-none">RUNWAY</span>
            </motion.div>
          </div>
        );
      case 'CapCut':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-neutral-905 border border-cyan-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-cyan-400 transition-all duration-300">
            <div className="absolute inset-0 bg-cyan-500/5" />
            <motion.div 
              animate={{ rotate: [0, 6, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="flex flex-col items-center"
            >
              <Scissors className="w-4.5 h-4.5 text-cyan-400" />
              <span className="text-[6.5px] font-mono font-bold text-white tracking-widest leading-none mt-0.5">CC</span>
            </motion.div>
          </div>
        );
      case 'KineMaster':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-orange-950/40 border border-orange-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-orange-400 group-hover:bg-orange-950/60 transition-all duration-300">
            <div className="absolute inset-0 bg-orange-500/5" />
            <motion.div 
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <Workflow className="w-4.5 h-4.5 text-orange-400" />
            </motion.div>
            <span className="absolute bottom-0.5 text-[6px] text-white font-bold tracking-widest font-mono">KM</span>
          </div>
        );
      case 'PowerDirector':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-blue-950/40 border border-blue-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-blue-400 group-hover:bg-blue-950/60 transition-all duration-300">
            <div className="absolute inset-0 bg-blue-500/5 animate-pulse" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            >
              <Zap className="w-4.5 h-4.5 text-blue-400" />
            </motion.div>
            <span className="absolute text-[6px] font-bold text-white font-mono mt-7">PWR</span>
          </div>
        );
      case 'InShot':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-red-950/40 border border-red-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-red-400 group-hover:bg-red-950/60 transition-all duration-300">
            <div className="absolute inset-0 bg-red-500/5" />
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <Crop className="w-4.5 h-4.5 text-red-500" />
            </motion.div>
            <span className="absolute bottom-0.5 text-[6.5px] text-white font-mono font-bold tracking-tighter">INSHOT</span>
          </div>
        );
      case 'YouTube Studio':
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-red-950/40 border border-red-500/35 rounded-xl overflow-hidden shadow-lg group-hover:border-red-400 group-hover:bg-red-950/60 transition-all duration-300">
            <div className="absolute inset-0 bg-red-505/5" />
            <motion.div 
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="flex flex-col items-center"
            >
              <Youtube className="w-4.5 h-4.5 text-red-500" />
              <span className="text-[6.5px] font-mono font-black text-white tracking-widest mt-0.5">STUDIO</span>
            </motion.div>
          </div>
        );
      default:
        return (
          <div className="relative w-10 h-10 flex items-center justify-center bg-gray-900 border border-gray-800 rounded-xl">
            <Award className="w-4.5 h-4.5 text-gray-400" />
          </div>
        );
    }
  };

  return (
    <section 
      id="skills" 
      className="py-24 sm:py-32 bg-[#090d16] relative overflow-hidden"
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-[30%] left-[-10%] w-[350px] h-[350px] bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[-10%] w-[350px] h-[350px] bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-16">
          <span className="font-mono text-xs text-brand-cyan tracking-widest uppercase block mb-2">
            
          </span>
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-white tracking-tight">
            Technical Proficiencies & Mastery Level
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple rounded mt-4" />
        </div>

        {/* Layout: Sidebar Controls + Main Vis Screen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* Left Sidebar Columns: Tab switches */}
          <div className="lg:col-span-4 flex flex-col gap-4 text-left">
            {categories.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`p-5 rounded-2xl border text-left cursor-pointer transition-all duration-300 relative ${
                    isActive
                      ? 'bg-gray-950 border-gray-700 shadow-xl'
                      : 'bg-gray-905 border-gray-800/60 hover:border-gray-800 text-gray-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className={`p-2 rounded-lg bg-gray-900 border border-gray-800 text-white ${isActive ? 'text-brand-cyan animate-pulse' : 'text-gray-500'}`}>
                      {cat.icon}
                    </span>
                    <span className="font-display font-semibold text-sm tracking-wide text-white">
                      {cat.label}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 font-sans leading-relaxed">
                    {cat.summary}
                  </p>
                  
                  {isActive && (
                    <motion.div
                      layoutId="skillsActiveOrb"
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-brand-cyan shadow-[0_0_10px_rgba(6,182,212,0.8)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Interactive Graphs screen */}
          <div className="lg:col-span-8 p-8 rounded-2xl bg-[#030712] border border-gray-800/80 shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                
                {/* Visual Radial proficiency and details overview */}
                <div className="flex flex-col justify-between text-left h-full min-h-[350px]">
                  <div>
                    <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest block mb-1">
                     
                    </span>
                    <h3 className="font-display font-semibold text-2xl text-white tracking-tight mb-4">
                      {activeTab} proficiency
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans mb-8">
                      
                    </p>
                  </div>

                  {/* Circular gauges representational area with Dynamic Average value */}
                  <div className="flex items-center gap-6 p-5 rounded-xl bg-gray-905 border border-gray-800/80 mb-4">
                    <div className="relative w-24 h-24 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        {/* Track circle */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          className="stroke-gray-800 fill-none"
                          strokeWidth="6"
                        />
                        {/* Value Circle */}
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="40"
                          className="stroke-brand-cyan fill-none"
                          strokeWidth="6"
                          strokeDasharray="251.2"
                          initial={{ strokeDashoffset: 251.2 }}
                          animate={{ 
                            strokeDashoffset: 251.2 - (251.2 * averageProficiency) / 100 
                          }}
                          transition={{ duration: 1.2, ease: 'easeOut' }}
                        />
                      </svg>
                      {/* Metric text overlay */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center font-display">
                        <span className="text-xl font-bold text-white leading-none">
                          {averageProficiency}%
                        </span>
                        <span className="font-mono text-[8px] text-gray-500 uppercase tracking-wide mt-1">
                          AVG
                        </span>
                      </div>
                    </div>

                    <div className="flex-1">
                      <h4 className="font-mono text-[10px] text-brand-purple tracking-wider uppercase font-semibold mb-1">
                        System Assessment
                      </h4>
                      <p className="text-[11px] text-gray-400 leading-relaxed font-sans">
                        Advanced autonomous skill validation. Interactive components and exact responsive branding representations structured without execution failure.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Grid of beautifully designed Skill Cards */}
                <div className="flex flex-col gap-5 text-left justify-start overflow-y-auto max-h-[500px] pr-2 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
                  {currentSkills.map((skill, index) => {
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="group p-4 bg-gray-950/60 border border-gray-800/80 hover:border-gray-700 hover:bg-gray-950 rounded-xl transition-all duration-300 shadow-md relative"
                        onMouseEnter={() => setHoveredSkill(skill.name)}
                        onMouseLeave={() => setHoveredSkill(null)}
                      >
                        <div className="flex items-center gap-3.5">
                          {/* Rich customized animated logo */}
                          {renderExactLogo(skill.name)}
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-display font-bold text-sm text-white group-hover:text-brand-cyan transition-colors duration-250 truncate">
                                {skill.name}
                              </span>
                              <span className="font-mono text-xs text-brand-purple font-semibold">
                                {skill.level}%
                              </span>
                            </div>

                            {/* Custom progress bar */}
                            <div className="h-1.5 w-full bg-gray-900 rounded-full overflow-hidden mb-2">
                              <motion.div
                                className="h-full bg-gradient-to-r from-brand-cyan to-brand-purple"
                                initial={{ width: 0 }}
                                animate={{ width: `${skill.level}%` }}
                                transition={{ duration: 0.8, delay: index * 0.05 }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Expandable sub-attributes detail list on hover or static */}
                        <div className="mt-2.5 flex flex-wrap gap-1">
                          {skill.details.map((sub) => (
                            <span 
                              key={sub} 
                              className="px-2 py-0.5 rounded-md bg-gray-905 border border-gray-850 text-[9px] text-gray-500 font-mono transition-all group-hover:text-gray-300 group-hover:border-gray-800 group-hover:bg-gray-900"
                            >
                              {sub}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
