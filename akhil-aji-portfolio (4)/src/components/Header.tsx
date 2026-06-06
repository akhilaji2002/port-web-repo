import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Github, Linkedin, Youtube, Briefcase, Mail } from 'lucide-react';
import { USER_INFO } from '../data';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Determine active section based on scroll position
      const sections = ['home', 'about', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleScrollTo = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  return (
    <motion.header 
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#030712]/80 backdrop-blur-md border-b border-gray-800/60 py-4 shadow-lg' 
          : 'bg-transparent py-6'
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Brand Name */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="cursor-pointer group flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-brand-cyan to-brand-purple flex items-center justify-center font-display font-bold text-white shadow-[0_0_15px_rgba(6,182,212,0.3)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] transition-all duration-300">
           AA
          </div>
          <div className="text-left">
            <h1 className="font-display font-medium text-lg text-white leading-none tracking-tight group-hover:text-brand-cyan transition-colors duration-200">
              {USER_INFO.name}
            </h1>
            <span className="font-mono text-[10px] text-gray-500 tracking-wider">
              PORTFOLIO
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleScrollTo(item.id)}
                  className={`relative font-sans text-sm font-medium tracking-wide transition-colors py-1.5 cursor-pointer ${
                    activeSection === item.id 
                      ? 'text-brand-cyan' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div 
                      layoutId="activeUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-cyan to-brand-purple rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="h-4 w-[1px] bg-gray-800" />

          {/* Icons and CTA */}
          <div className="flex items-center gap-4">
            <a 
              href={USER_INFO.github} 
              target="_blank" 
              rel="noreferrer"
              className="text-gray-400 hover:text-brand-cyan transition-colors duration-200"
              aria-label="GitHub Profile"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a 
              href={USER_INFO.linkedin} 
              target="_blank" 
              rel="noreferrer"
              className="text-gray-400 hover:text-brand-cyan transition-colors duration-200"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
            <a 
              href={USER_INFO.youtube} 
              target="_blank" 
              rel="noreferrer"
              className="text-gray-400 hover:text-brand-cyan transition-colors duration-200"
              aria-label="YouTube Channel"
            >
              <Youtube className="w-4.5 h-4.5" />
            </a>
            <button
              onClick={() => handleScrollTo('contact')}
              className="px-4 py-2 rounded-lg font-sans text-xs font-semibold uppercase tracking-wider bg-gray-900 border border-gray-800 text-white hover:border-brand-cyan hover:text-brand-cyan transition-all duration-300 shadow-sm"
            >
              Let's Talk
            </button>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => handleScrollTo('contact')}
            className="px-3 py-1.5 rounded-lg font-sans text-[10px] font-semibold uppercase tracking-wider bg-gray-900 border border-gray-800 text-white hover:border-brand-cyan transition-all duration-200"
          >
            Contact
          </button>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-400 hover:text-white focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            className="md:hidden absolute top-full left-0 right-0 bg-[#030712] border-b border-gray-800 shadow-2xl overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              <ul className="flex flex-col gap-4">
                {menuItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => handleScrollTo(item.id)}
                      className={`block w-full text-left font-display font-medium text-lg ${
                        activeSection === item.id ? 'text-brand-cyan' : 'text-gray-300'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
              
              <div className="h-[1px] w-full bg-gray-800" />
              
              <div className="flex flex-wrap items-center gap-6">
                <a 
                  href={USER_INFO.github} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Github className="w-4.5 h-4.5" /> Github
                </a>
                <a 
                  href={USER_INFO.linkedin} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Linkedin className="w-4.5 h-4.5" /> LinkedIn
                </a>
                <a 
                  href={USER_INFO.youtube} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Youtube className="w-4.5 h-4.5 text-rose-500" /> YouTube
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
