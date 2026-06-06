import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Figma, Video, ArrowUpRight, GraduationCap, Server, HelpCircle, Briefcase, Download, FileText } from 'lucide-react';
import { USER_INFO, DEVELOPMENT_EXPERIENCE } from '../data';

export default function About() {
  const [activeTab, setActiveTab] = useState<'philosophy' | 'experience'>('philosophy');
  const [ytStats, setYtStats] = useState<{ viewCount: string; subscriberCount: string; videoCount: string } | null>(null);

  useEffect(() => {
    fetch('/api/youtube-stats')
      .then((res) => res.json())
      .then((data) => setYtStats(data))
      .catch((err) => console.error('Error fetching youtube stats in About:', err));
  }, []);

  const getTimelineIcon = (type: 'dev' | 'design' | 'video') => {
    switch (type) {
      case 'dev': return <Server className="w-5 h-5 text-cyan-400" />;
      case 'design': return <Figma className="w-5 h-5 text-pink-400" />;
      case 'video': return <Video className="w-5 h-5 text-brand-purple" />;
    }
  };

  const getTimelineColors = (type: 'dev' | 'design' | 'video') => {
    switch (type) {
      case 'dev': return 'border-cyan-500/20 bg-cyan-950/20 text-cyan-400';
      case 'design': return 'border-pink-500/20 bg-pink-950/20 text-pink-400';
      case 'video': return 'border-purple-500/20 bg-purple-950/20 text-brand-purple';
    }
  };

  return (
    <section 
      id="about" 
      className="py-24 sm:py-32 bg-[#090d16] relative overflow-hidden"
    >
      {/* Background decoration elements */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 bg-brand-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-left mb-16">
          <span className="font-mono text-xs text-brand-cyan tracking-widest uppercase block mb-2">
            BIOGRAPHY
          </span>
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-white tracking-tight">
            About Me
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple rounded mt-4" />
        </div>

        {/* Dual-tabs selection buttons */}
        <div className="flex gap-4 border-b border-gray-800 pb-px mb-12">
          <button
            onClick={() => setActiveTab('philosophy')}
            className={`pb-4 px-2 font-display text-sm font-semibold tracking-wide cursor-pointer relative ${
              activeTab === 'philosophy' ? 'text-white' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            Profile
            {activeTab === 'philosophy' && (
              <motion.div 
                layoutId="aboutUnderline"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-cyan to-brand-purple"
              />
            )}
          </button>
          
          <button
            onClick={() => setActiveTab('experience')}
            className={`pb-4 px-2 font-display text-sm font-semibold tracking-wide cursor-pointer relative ${
              activeTab === 'experience' ? 'text-white' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            Experience
            {activeTab === 'experience' && (
              <motion.div 
                layoutId="aboutUnderline"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-cyan to-brand-purple"
              />
            )}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'philosophy' ? (
            <motion.div
              key="philosophy"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              {/* Left Part: Narrative Bio */}
              <div className="lg:col-span-7 flex flex-col justify-start text-left gap-6">
                <h3 className="font-display font-semibold text-2xl text-white tracking-tight">
                  The Synthesis of Technology & Creativity
                </h3>
                <p className="text-gray-400 font-sans text-base sm:text-lg leading-relaxed">
                  {USER_INFO.aboutBrief}
                </p>
                <p className="text-gray-400 font-sans text-base leading-relaxed">
                  Since June 2025, I’ve been working as a Java Full Stack Developer at Telious Technologies in Kochi. I hold a BSc in Electronics and have completed certifications in Database Management Systems from NPTEL IIT Madras and Java Full Stack Development from Qspiders, Kochi.
                </p>
                <p className="text-gray-400 font-sans text-base leading-relaxed">
                  I bring a structured, analytical approach to technology and also have experience in social media management and content analytics. I’m eager to use my technical and data-driven mindset to optimize content performance and create engaging visuals across platforms.
                </p>

               
              </div>

              {/* Right Part: Profile Quote/Accent card with subtle info layout */}
              <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-2xl bg-gradient-to-tr from-gray-950 to-gray-900 border border-gray-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-cyan/5 rounded-full blur-xl pointer-events-none" />
                
                <div className="text-left font-mono">
                  <span className="text-[10px] text-brand-cyan uppercase tracking-widest block mb-4">
                    // BIO DATA METADATA
                  </span>
                  
                  <div className="flex flex-col gap-4">
                    <div className="border-b border-gray-800 pb-3">
                      <span className="text-[10px] text-gray-500 block uppercase">Role Focus</span>
                      <span className="text-xs text-white font-semibold uppercase tracking-wide">
                        Java Fullstack Developer | UI/UX Developer | AI Video Developer 
                      </span>
                    </div>
                    <div className="border-b border-gray-800 pb-3">
                      <span className="text-[10px] text-gray-500 block uppercase">Experience</span>
                      <span className="text-xs text-brand-cyan font-semibold">
                        1+ Year Professional Experience in Software Development
                      </span>
                    </div>
                    <div className="border-b border-gray-800 pb-3">
                      <span className="text-[10px] text-gray-500 block uppercase">UI Projects</span>
                      <span className="text-xs text-pink-400 font-semibold">
                        1 (Interactive UI/UX Project & Blueprints)
                      </span>
                    </div>
                    <div className="border-b border-gray-800 pb-3">
                      <span className="text-[10px] text-gray-500 block uppercase">YouTube Channel</span>
                      <span className="text-xs text-red-400 font-semibold flex items-center gap-1.5">
                        {ytStats ? (
                          <>
                            {ytStats.viewCount} // {ytStats.subscriberCount}
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          </>
                        ) : (
                          'Measuring...'
                        )}
                      </span>
                    </div>
                    <div className="border-b border-gray-800 pb-3">
                      <span className="text-[10px] text-gray-500 block uppercase">Location</span>
                      <span className="text-xs text-white font-semibold">
                        {USER_INFO.location}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase">Backend</span>
                      <span className="text-xs text-brand-cyan font-semibold">
                        Java Spring Boot , Hibernate, MVC
                      </span>
                       <span className="text-[10px] text-gray-500 block uppercase">Frontend</span>
                       <span className="text-xs text-brand-cyan font-semibold">
                       Html5 ,CSS3, JavaScript, JSF
                      </span>
                       <span className="text-[10px] text-gray-500 block uppercase">Development Platforms</span>
                       <span className="text-xs text-brand-cyan font-semibold">
                        Eclipse IDE , VS Code , Git
                      </span>
                       <span className="text-[10px] text-gray-500 block uppercase">UI/UX Design</span>
                       <span className="text-xs text-brand-cyan font-semibold">
                       Canva, Figma, Adobe Photoshop, Picsart
                      </span>
                       <span className="text-[10px] text-gray-500 block uppercase">Database</span>
                       <span className="text-xs text-brand-cyan font-semibold">
                        MySQL, SQL
                      </span>
                    </div>
                    <div className="pt-2">
                      <a
                        href={USER_INFO.resumeUrl}
                        download="Resume.Akhil Aji.pdf"
                        className="w-full py-2.5 rounded-xl bg-cyan-950/20 border border-brand-cyan/20 hover:border-brand-cyan hover:bg-brand-cyan/10 transition-all duration-300 text-xs font-mono font-semibold text-brand-cyan hover:text-white flex items-center justify-center gap-2 mt-2"
                      >
                        <Download className="w-3.5 h-3.5" /> Download CV
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="experience"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="max-w-4xl mx-auto"
            >
              <div className="relative border-l border-gray-800 pl-6 sm:pl-10 text-left flex flex-col gap-12">
                {DEVELOPMENT_EXPERIENCE.map((exp, index) => (
                  <motion.div
                    key={exp.id}
                    className="relative group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {/* Interactive timeline orb */}
                    <div className={`absolute -left-[51px] sm:-left-[61px] top-1 p-1.5 rounded-xl border ${getTimelineColors(exp.type)} shadow-[0_0_15px_rgba(0,0,0,0.5)] z-20 transition-all group-hover:scale-110 duration-300`}>
                      {getTimelineIcon(exp.type)}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                      <div>
                        <span className="font-mono text-[10px] tracking-wider text-brand-cyan bg-cyan-950/20 px-2 py-1 rounded border border-cyan-500/10 uppercase mr-3">
                          {exp.type === 'dev' ? 'Java Engineering' : exp.type === 'design' ? 'UI/UX Blueprints' : 'AI Media Direction'}
                        </span>
                        <h3 className="font-display font-semibold text-lg sm:text-xl text-white inline-block mt-2 sm:mt-0">
                          {exp.role}
                        </h3>
                      </div>
                      <span className="font-mono text-xs text-gray-500 tracking-wider font-semibold">
                        {exp.period}
                      </span>
                    </div>

                    <p className="font-mono text-sm text-brand-purple font-medium mb-3">
                      {exp.company}
                    </p>
                    
                    <p className="text-gray-400 font-sans text-sm leading-relaxed mb-4 max-w-3xl">
                      {exp.description}
                    </p>

                    <ul className="flex flex-col gap-2 pl-1">
                      {exp.highlights.map((highlight, hIndex) => (
                        <li key={hIndex} className="text-gray-500 text-xs font-sans flex items-start gap-2.5">
                          <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${exp.type === 'dev' ? 'bg-brand-cyan' : exp.type === 'design' ? 'bg-pink-400' : 'bg-brand-purple'}`} />
                          <span className="leading-relaxed group-hover:text-gray-300 transition-colors duration-200">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
