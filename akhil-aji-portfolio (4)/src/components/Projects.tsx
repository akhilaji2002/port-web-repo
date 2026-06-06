import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ExternalLink, ArrowRight, Eye, Sparkles, X, ChevronRight, Youtube, Play, Users, Tv, Film } from 'lucide-react';
import { Project, ProjectCategory } from '../types';
import { PROJECTS_DATA } from '../data';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [ytStats, setYtStats] = useState<{ viewCount: string; subscriberCount: string; videoCount: string } | null>(null);

  useEffect(() => {
    fetch('/api/youtube-stats')
      .then((res) => res.json())
      .then((data) => setYtStats(data))
      .catch((err) => console.error('Error fetching youtube stats in Projects:', err));
  }, []);

  const categories: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: 'All Artifacts' },
    { id: 'java', label: 'Java Architecture' },
    { id: 'uiux', label: 'UI/UX Blueprints' },
    { id: 'video', label: 'AI Cinematics' }
  ];

  const filteredProjects = activeCategory === 'all' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === activeCategory);

  const getCategoryTheme = (category: 'java' | 'uiux' | 'video') => {
    switch (category) {
      case 'java':
        return {
          bg: 'bg-cyan-950/20',
          border: 'border-cyan-500/20',
          text: 'text-cyan-400 font-mono text-[10px]'
        };
      case 'uiux':
        return {
          bg: 'bg-pink-950/20',
          border: 'border-pink-500/20',
          text: 'text-pink-400 font-mono text-[10px]'
        };
      case 'video':
        return {
          bg: 'bg-purple-950/20',
          border: 'border-purple-500/20',
          text: 'text-brand-purple font-mono text-[10px]'
        };
    }
  };

  const renderYoutubeShowcase = () => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="col-span-full w-full"
      >
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-905 via-gray-955 to-[#1a0808]/40 border border-red-500/25 p-6 sm:p-10 shadow-[0_0_50px_-12px_rgba(239,68,68,0.15)] flex flex-col lg:flex-row gap-8 items-center text-left">
          {/* Decorative Red Laser Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-600/5 rounded-full blur-[100px] pointer-events-none" />

          {/* Video Preview Aspect Frame / Thumbnail with play button */}
          <div className="relative w-full lg:w-[320px] aspect-[16/10] rounded-2xl overflow-hidden bg-black/60 border border-gray-800 flex-shrink-0 group shadow-lg">
            <img 
              src='src/assets/images/b (1).png'
              alt="Black Screen YouTube Thumbnail"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <a 
                href="https://www.youtube.com/@BlackScreen-Admin"
                target="_blank"
                rel="noreferrer"
                className="w-14 w-14 sm:w-16 sm:h-16 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg hover:bg-red-500 hover:scale-110 active:scale-95 transition-all duration-300"
              >
                <Play className="w-8 h-8 fill-white ml-1" />
              </a>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              
            </div>
          </div>

          {/* Stats & Meta details */}
          <div className="flex-grow w-full flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Youtube className="w-5 h-5 text-red-500 fill-red-500" />
                <span className="font-mono text-[10px] text-red-400 font-bold tracking-widest uppercase">
                  Youtube Channel
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="Connected Live" />
              </div>
              <h3 className="font-display font-medium text-2xl sm:text-3xl text-white tracking-tight mb-3">
                Blackscreen Productions
              </h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed max-w-xl mb-6">
                Welcome to 'Black Screen', the ultimate destination for captivating animation videos, thrilling web series, and cinematic digital storytelling!
              </p>
            </div>

            {/* Premium Stats Row */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 border-y border-gray-800/80 py-5 mb-6 max-w-lg">
              <div>
                <span className="text-[9px] text-gray-500 font-mono block uppercase tracking-wide">Total Views</span>
                <span className="font-display font-semibold text-lg sm:text-xl text-white tracking-tight">
                  {ytStats ? ytStats.viewCount.replace(/views/gi, '').trim() : '61,057'}
                </span>
              </div>
              <div>
                <span className="text-[9px] text-gray-500 font-mono block uppercase tracking-wide">Subscribers</span>
                <span className="font-display font-semibold text-lg sm:text-xl text-white tracking-tight">
                  {ytStats ? ytStats.subscriberCount.replace(/subscribers/gi, '').trim() : '67'}
                </span>
              </div>
              <div>
                <span className="text-[9px] text-gray-500 font-mono block uppercase tracking-wide">Videos</span>
                <span className="font-display font-semibold text-lg sm:text-xl text-white tracking-tight">
                  {ytStats ? ytStats.videoCount.replace(/videos/gi, '').trim() : '61'}
                </span>
              </div>
            </div>

            {/* CTA Link Button */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://www.youtube.com/@BlackScreen-Admin"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_4px_15px_rgba(239,68,68,0.2)] hover:shadow-[0_4px_25px_rgba(239,68,68,0.35)] cursor-pointer"
              >
                <Youtube className="w-4 h-4 fill-white" /> Go to YouTube Channel <ArrowRight className="w-3.5 h-3.5" />
              </a>
              
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
                <span>@BlackScreen-Admin</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section 
      id="projects" 
      className="py-24 sm:py-32 bg-[#030712] relative overflow-hidden"
    >
      {/* Background Decorative Blur */}
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-left mb-16">
          <span className="font-mono text-xs text-brand-cyan tracking-widest uppercase block mb-2" />
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-white tracking-tight">
            Projects
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple rounded mt-4" />
        </div>

        {/* Filter Selection Tabs */}
        <div className="flex flex-wrap items-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full font-display text-xs font-semibold tracking-wide border cursor-pointer transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-brand-cyan to-brand-purple border-transparent text-white shadow-md'
                  : 'bg-gray-905 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Layout Stage */}
        <div className="mt-4">
          <AnimatePresence mode="popLayout">
            {activeCategory === 'video' ? (
              renderYoutubeShowcase()
            ) : (
              <div className="flex flex-col gap-16">
                <motion.div 
                  layout
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {filteredProjects.length === 0 ? (
                    <motion.div
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="col-span-full py-16 text-center border border-dashed border-gray-800 rounded-2xl bg-gray-905/40"
                    >
                      <span className="font-mono text-xs text-gray-500 block mb-1 uppercase tracking-wider">
                        0 Active Blueprints
                      </span>
                      <span className="text-sm text-gray-400">
                        
                      </span>
                    </motion.div>
                  ) : (
                    filteredProjects.map((project) => {
                      const theme = getCategoryTheme(project.category);
                      return (
                        <motion.div
                          layout
                          key={project.id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.4 }}
                          className="group rounded-2xl bg-gray-905 border border-gray-800/80 overflow-hidden flex flex-col h-full hover:border-gray-700 transition-all duration-300"
                        >
                          {/* Thumbnail Container */}
                          <div className="relative aspect-[4/3] overflow-hidden bg-gray-950">
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              referrerPolicy="no-referrer"
                            />
                            
                            {/* Hover Inspect Overlay */}
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                              <button
                                onClick={() => setSelectedProject(project)}
                                className="px-4 py-2.5 rounded-xl bg-white text-black font-sans text-xs font-bold tracking-wide flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 cursor-pointer shadow-lg"
                              >
                                <Eye className="w-4 h-4" /> Inspect Core
                              </button>
                            </div>

                            {/* Category Stamp */}
                            <span className={`absolute top-4 left-4 px-2.5 py-1 rounded-md border backdrop-blur-md font-semibold tracking-wide uppercase ${theme.bg} ${theme.border} ${theme.text}`}>
                              {project.category === 'java' ? 'Java Core' : project.category === 'uiux' ? 'UI/UX Kit' : 'AI Video Film'}
                            </span>

                            <span className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono text-gray-400 uppercase">
                              YEAR: {project.year}
                            </span>
                          </div>

                          {/* Text Container */}
                          <div className="p-6 flex flex-col justify-between flex-grow text-left">
                            <div>
                              <h3 className="font-display font-bold text-xl text-white tracking-tight mb-1 group-hover:text-brand-cyan transition-colors duration-200">
                                {project.title}
                              </h3>
                              <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-4">
                                {project.subtitle}
                              </p>
                              <p className="font-sans text-sm text-gray-400 leading-relaxed mb-6">
                                {project.description.length > 120 
                                  ? `${project.description.substring(0, 115)}...` 
                                  : project.description}
                              </p>
                            </div>

                            <div>
                              {/* Tech Flags */}
                              <div className="flex flex-wrap gap-1.5 mb-6">
                                {project.tech.map((t) => (
                                  <span key={t} className="px-2 py-0.5 rounded bg-gray-900 border border-gray-800 text-[10px] text-gray-400 font-mono">
                                    {t}
                                  </span>
                                ))}
                              </div>

                              {/* Expand Core Details Button */}
                              <button
                                onClick={() => setSelectedProject(project)}
                                className="w-full py-2.5 rounded-xl bg-gray-901 border border-gray-800 text-xs font-semibold uppercase tracking-wider text-white hover:text-brand-cyan hover:border-brand-cyan flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
                              >
                                Details <ArrowRight className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })
                  )}
                </motion.div>

                {activeCategory === 'all' && (
                  <div className="mt-8 border-t border-gray-900/60 pt-16">
                    <div className="text-left mb-8">
                      <span className="font-mono text-[10px] text-red-500 font-bold tracking-widest uppercase block mb-1">
                        AI Content Channels
                      </span>
                      <h4 className="font-display font-medium text-2xl text-white tracking-tight">Creative Production</h4>
                    </div>
                    {renderYoutubeShowcase()}
                  </div>
                )}
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Project Expanded Modal Backdrop with Framer Motion triggers */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative w-full max-w-3xl bg-gray-905 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl text-left"
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                transition={{ duration: 0.3 }}
              >
                {/* Clean prominent top-right close circle button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-gray-900/80 border border-gray-800 text-gray-400 hover:text-white hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-md backdrop-blur-sm"
                  aria-label="Close modal window"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Banner image */}
                <div className="relative h-32 sm:h-40 bg-gray-950">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover opacity-65"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-gray-905 to-transparent p-6 pt-12">
                    <span className="font-mono text-[10px] text-brand-cyan uppercase tracking-widest block mb-1 font-semibold">
                      {selectedProject.subtitle}
                    </span>
                    <h3 className="font-display font-medium text-2xl sm:text-3xl text-white tracking-tight">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Core details mapping */}
                <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 max-h-[45vh] overflow-y-auto w-full">
                  
                  {/* Left Column: Description & Specs */}
                  <div className="md:col-span-7 flex flex-col gap-4">
                    <p className="text-gray-300 font-sans text-sm sm:text-base leading-relaxed">
                      {selectedProject.description}
                    </p>

                    <div className="mt-2">
                      <h4 className="font-display font-semibold text-white text-xs uppercase tracking-wider mb-3">
                        
                      </h4>
                      <ul className="flex flex-col gap-2.5">
                        {selectedProject.highlights.map((highlight, index) => (
                          <li key={index} className="text-gray-400 text-xs font-sans flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan mt-1.5 flex-shrink-0" />
                            <span className="leading-relaxed">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column: Meta details, stack */}
                  <div className="md:col-span-5 flex flex-col justify-start p-5 rounded-xl bg-gray-900/50 border border-gray-800/80">
                    <div>
                      <h4 className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-3">
                        CORE STACK
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.tech.map((t) => (
                          <span key={t} className="px-2 py-0.5 rounded bg-gray-950 border border-gray-800 text-[10px] text-gray-300 font-mono">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
