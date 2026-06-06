import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, Code2, Cpu, Video, Figma, ChevronRight, Briefcase, Download } from 'lucide-react';
import { USER_INFO } from '../data';

// Path to the image we generated earlier
const PROFILE_IMAGE = 'src/assets/images/Akhil Aji .jpeg';

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [ytStats, setYtStats] = useState<{ viewCount: string; subscriberCount: string; videoCount: string } | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % USER_INFO.roles.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetch('/api/youtube-stats')
      .then((res) => res.json())
      .then((data) => setYtStats(data))
      .catch((err) => console.error('Error fetching youtube stats in Hero:', err));
  }, []);

  const handleScrollToNext = () => {
    const nextSection = document.getElementById('about');
    if (nextSection) {
      window.scrollTo({
        top: nextSection.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  const roleIcons = [
    <Cpu className="w-5 h-5 text-brand-cyan" />,
    <Figma className="w-5 h-5 text-pink-400" />,
    <Video className="w-5 h-5 text-brand-purple" />
  ];

  return (
    <section 
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#030712]"
    >
      {/* Dynamic Background Noise & Blur Nodes */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-brand-cyan/10 rounded-full blur-[100px] custom-radial-glow" />
        <div className="absolute bottom-[20%] right-[10%] w-[450px] h-[450px] bg-brand-purple/10 rounded-full blur-[120px] custom-radial-glow" />
        
        {/* Fine techno grid backdrop */}
        <div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column - Tech-Craft Typography */}
        <div className="lg:col-span-7 flex flex-col justify-center items-start text-left lg:pr-6">
          
          {/* Availability Flag */}
          <motion.div 
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/45 border border-cyan-500/10 text-[11px] font-mono text-cyan-400 tracking-wider uppercase mb-7"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-cyan"></span>
            </span>
            {USER_INFO.availability}
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="font-mono text-xs text-gray-400 tracking-widest uppercase mb-2 block">
              SOFTWARE DEVELOPER & DIGITAL DESIGNER
            </span>
            <h2 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl text-white tracking-tight leading-none mb-4">
              I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-cyan-300 to-brand-purple leading-normal">{USER_INFO.name}</span>
            </h2>
          </motion.div>

          {/* Sliding Roles Block */}
          <div className="h-10 sm:h-12 overflow-hidden mb-6 flex items-center gap-3">
            <span className="font-sans font-medium text-lg text-gray-400">Specialize as</span>
            <div className="relative flex items-center h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentRoleIndex}
                  className="flex items-center gap-2 font-display font-medium text-2xl sm:text-3xl text-white"
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -25, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="p-1.5 rounded-md bg-gray-905 border border-gray-800">
                    {roleIcons[currentRoleIndex]}
                  </span>
                  <span className="tracking-wide">
                    {USER_INFO.roles[currentRoleIndex]}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Tagline / Pitch */}
          <motion.p 
            className="text-gray-400 font-sans text-base sm:text-lg leading-relaxed max-w-xl mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {USER_INFO.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-wrap items-center gap-4 mb-12"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <button
              onClick={() => {
                const projSection = document.getElementById('projects');
                if (projSection) {
                  window.scrollTo({ top: projSection.offsetTop - 80, behavior: 'smooth' });
                }
              }}
              className="px-6 py-3.5 rounded-xl font-sans text-sm font-semibold tracking-wider uppercase flex items-center gap-2 bg-gradient-to-r from-brand-cyan to-brand-purple text-white shadow-[0_0_20px_rgba(6,182,212,0.35)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] cursor-pointer hover:scale-[1.02] transition-all duration-300"
            >
              Works <ChevronRight className="w-4.5 h-4.5" />
            </button>
            
            <button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  window.scrollTo({ top: contactSection.offsetTop - 80, behavior: 'smooth' });
                }
              }}
              className="px-6 py-3.5 rounded-xl font-sans text-sm font-semibold tracking-wider uppercase flex items-center gap-2 bg-gray-900 border border-gray-800 text-white hover:border-brand-cyan hover:text-brand-cyan cursor-pointer transition-all duration-300"
            >
              Get in Touch
            </button>

            <a
              href={USER_INFO.resumeUrl}
              download="Resume.Akhil Aji.pdf"
              className="px-6 py-3.5 rounded-xl font-sans text-sm font-semibold tracking-wider uppercase flex items-center gap-2 bg-transparent border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-brand-cyan hover:text-white cursor-pointer transition-all duration-300"
            >
              Download CV <Download className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Highlight Stats (Underlined design flow) */}
          <motion.div 
            className="grid grid-cols-3 gap-8 sm:gap-12 border-t border-gray-800/80 pt-8 w-full max-w-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div>
              <p className="font-display font-medium text-3xl text-white">1+</p>
              <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mt-1">Year Experience in Software development
              </p>
            </div>
            <div>
              <p className="font-display font-medium text-3xl text-white">1</p>
              <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mt-1">UI Projects</p>
            </div>
            <div>
              <p className="font-display font-medium text-3xl text-white">
                {ytStats ? ytStats.viewCount.replace(/views/gi, '').trim() : (
                  <span className="inline-block w-16 h-7 bg-gray-800 animate-pulse rounded" />
                )}
              </p>
              <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mt-1 flex items-center gap-1">
                Video Views
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" title="Live Sync Active" />
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Column - Hand-Crafted Isometric Profile Frame */}
        <motion.div 
          className="lg:col-span-5 flex justify-center items-center relative"
          initial={{ opacity: 0, scale: 0.9, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="relative group w-72 h-72 sm:w-[350px] sm:h-[350px]">
            {/* Ambient Backlight Frame Glows */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-brand-cyan to-brand-purple opacity-30 group-hover:opacity-50 blur-xl transition duration-500" />
            
            {/* Tech boundary brackets */}
            <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-brand-cyan rounded-tl-lg" />
            <div className="absolute -top-3 -right-3 w-8 h-8 border-t-2 border-r-2 border-brand-purple rounded-tr-lg" />
            <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-cyan-300 rounded-bl-lg" />
            <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-purple-400 rounded-br-lg" />

            {/* Inner Portals */}
            <div className="absolute inset-0 rounded-2xl bg-[#090d16] border border-gray-800 overflow-hidden shadow-2xl">
              
              {/* Profile Image Asset */}
              <img 
                src={PROFILE_IMAGE} 
                alt={`${USER_INFO.name}'s Portrait`}
                className="w-full h-full object-cover opacity-95 group-hover:scale-105 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <button
          onClick={handleScrollToNext}
          className="flex flex-col items-center gap-1.5 text-gray-500 hover:text-white transition-colors cursor-pointer group"
          aria-label="Scroll to About Section"
        >
          <span className="font-mono text-[9px] uppercase tracking-widest">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4 text-brand-cyan" />
          </motion.div>
        </button>
      </div>
    </section>
  );
}
