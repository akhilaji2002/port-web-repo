import { motion } from 'motion/react';
import { ArrowUp, Github, Linkedin, Cpu } from 'lucide-react';
import { USER_INFO } from '../data';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-[#030712] border-t border-gray-900 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10 text-left">
        
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gray-905 border border-gray-800 flex items-center justify-center font-display font-medium text-xs text-brand-cyan">
            AA
          </div>
          <div>
            <p className="text-sm font-display font-semibold text-white tracking-wide">
              {USER_INFO.name}
            </p>
            <p className="font-mono text-[9px] text-gray-500 uppercase tracking-widest mt-0.5">
              JAVA DEVELOPER // DESIGNER // AI CINEMATOGRAPHER
            </p>
          </div>
        </div>

        {/* Legal and Year stamp */}
        <div className="text-center sm:text-right font-sans text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Akhil Aji. All Rights Reserved.</p>
          <div className="flex gap-4 justify-center sm:justify-end mt-2 font-mono text-[9px] uppercase tracking-wider text-gray-600">
            <span>TERMS // NORMAL</span>
            <span>CYPHER SECURE</span>
          </div>
        </div>

        {/* Back to top selector */}
        <button
          onClick={handleScrollToTop}
          className="p-3 rounded-xl bg-gray-905 border border-gray-800 text-gray-400 hover:text-white hover:border-brand-cyan hover:scale-105 transition-all duration-300 shadow-md cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>

      </div>
    </footer>
  );
}
