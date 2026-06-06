import { useState } from 'react';
import { Mail, MapPin, Copy, Github, FileText, ExternalLink, Linkedin, Youtube, Download, Phone, MessageCircle, Instagram } from 'lucide-react';
import { USER_INFO } from '../data';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(USER_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(USER_INFO.phone || '8590848467');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section 
      id="contact" 
      className="py-24 sm:py-32 bg-[#090d16] relative overflow-hidden"
    >
      {/* Visual glowing particle fields */}
      <div className="absolute right-0 bottom-10 w-[300px] h-[300px] bg-brand-cyan/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute left-10 top-10 w-[450px] h-[450px] bg-brand-purple/5  rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-16">
          <span className="font-mono text-xs text-brand-cyan tracking-widest uppercase block mb-2 font-semibold">
            GET IN TOUCH
          </span>
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-white tracking-tight">
            Contact
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple rounded mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8 items-start">
          
          {/* Left Column: Core Address and handles */}
          <div className="lg:col-span-5 text-left flex flex-col justify-start">
            <h3 className="font-display font-semibold text-2xl text-white tracking-tight mb-4">
              Let's craft something outstanding.
            </h3>
            <p className="text-gray-400 font-sans text-sm sm:text-base leading-relaxed mb-8 max-w-sm">
              Whether you need automated JVM integration, custom branding guidelines, or dynamic prompt setups for cinematic videos, feel free to establish coordinates.
            </p>

            <div className="flex flex-col gap-6 mb-12">
              
              {/* Copyable Phone item */}
              <div className="p-4 rounded-xl bg-gray-905 border border-gray-850 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="p-2 ml-1 rounded-lg bg-gray-900 border border-gray-800 text-emerald-400">
                    <Phone className="w-4.5 h-4.5" />
                  </span>
                  <div>
                    <span className="text-[10px] text-gray-500 font-mono block uppercase">CONTACT NUMBER</span>
                    <a href={`tel:${USER_INFO.phone || '8590848467'}`} className="text-xs sm:text-sm text-white font-semibold font-mono hover:text-brand-cyan transition-colors">
                      {USER_INFO.phone || '8590848467'}
                    </a>
                  </div>
                </div>
                
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="p-2 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:border-gray-700 cursor-pointer transition-all duration-300"
                  title="Copy Contact Number to Clipboard"
                >
                  {copiedPhone ? (
                    <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase py-0.5 px-0.5">Copied!</span>
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Copyable Email item */}
              <div className="p-4 rounded-xl bg-gray-905 border border-gray-850 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="p-2 ml-1 rounded-lg bg-gray-900 border border-gray-800 text-brand-cyan">
                    <Mail className="w-4.5 h-4.5" />
                  </span>
                  <div>
                    <span className="text-[10px] text-gray-500 font-mono block uppercase">DIRECT ADDRESS</span>
                    <a href={`mailto:${USER_INFO.email}`} className="text-xs sm:text-sm text-white font-semibold font-mono hover:text-brand-cyan transition-colors">
                      {USER_INFO.email}
                    </a>
                  </div>
                </div>
                
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:border-gray-700 cursor-pointer transition-all duration-300"
                  title="Copy Email to Clipboard"
                >
                  {copiedEmail ? (
                    <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase py-0.5 px-0.5">Copied!</span>
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Location indicator */}
              <div className="p-4 rounded-xl bg-gray-905 border border-gray-850 flex items-center gap-3">
                <span className="p-2 ml-1 rounded-lg bg-gray-900 border border-gray-800 text-pink-400">
                  <MapPin className="w-4.5 h-4.5" />
                </span>
                <div>
                  <span className="text-[10px] text-gray-500 font-mono block uppercase">BASE LOCATION</span>
                  <span className="text-xs sm:text-sm text-white font-semibold">{USER_INFO.location}</span>
                </div>
              </div>
            </div>

            {/* Social handles list as requested in prompt */}
            <div>
              <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest block mb-4">
                SOCIAL COORDINATES
              </span>
              <div className="flex flex-wrap gap-3">
                <a
                  href={USER_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-905 border border-gray-850 text-gray-400 hover:text-white hover:border-brand-cyan transition-all duration-300 text-xs font-mono font-semibold"
                >
                  <Github className="w-4 h-4" /> GitHub <ExternalLink className="w-3 h-3 opacity-45" />
                </a>
                
                <a
                  href={USER_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-905 border border-gray-850 text-gray-400 hover:text-white hover:border-brand-cyan transition-all duration-300 text-xs font-mono font-semibold"
                >
                  <Linkedin className="w-4 h-4 text-[#0a66c2]" /> LinkedIn <ExternalLink className="w-3 h-3 opacity-45" />
                </a>

                <a
                  href={USER_INFO.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-950/20 border border-rose-500/20 text-rose-400 hover:border-rose-500 hover:text-white transition-all duration-300 text-xs font-mono font-semibold"
                >
                  <Youtube className="w-4 h-4" /> YouTube Channel <ExternalLink className="w-3 h-3 opacity-45" />
                </a>

                <a
                  href={USER_INFO.resumeUrl}
                  download="Resume.Akhil Aji.pdf"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-cyan-400 hover:border-brand-cyan hover:text-white transition-all duration-300 text-xs font-mono font-semibold"
                >
                  <Download className="w-4 h-4" /> Download CV <FileText className="w-3 h-3 opacity-45" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interaction Hub */}
          <div className="lg:col-span-7 w-full p-8 rounded-2xl bg-[#030712] border border-gray-800/80 shadow-2xl flex flex-col gap-6 relative">
            <div className="text-left mb-2">
              <span className="font-mono text-[10px] text-brand-cyan uppercase tracking-widest font-semibold block mb-2">
                Message
              </span>
              <h4 className="font-display font-medium text-xl text-white tracking-tight">
                Connect Directly via Daily Apps
              </h4>
              
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              {/* WhatsApp Card */}
              <a
                href={USER_INFO.whatsapp || "https://wa.me/918590848467"}
                target="_blank"
                rel="noreferrer"
                className="group relative p-6 rounded-xl border border-emerald-500/10 bg-emerald-950/5 hover:border-emerald-500/30 hover:bg-emerald-950/10 transition-all duration-300 flex flex-col justify-between align-start text-left gap-6 h-48 cursor-pointer"
              >
                <div className="flex justify-between items-start w-full">
                  <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 group-hover:scale-110 transition-transform duration-300">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <ExternalLink className="w-4 h-4 text-emerald-400/50 group-hover:text-emerald-400 transition-colors" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-emerald-500 uppercase tracking-widest block font-medium mb-1">
                    WhatsApp
                  </span>
                  <h5 className="font-display font-semibold text-lg text-white group-hover:text-emerald-300 transition-colors">
                    +91 8590848467
                  </h5>
                  
                </div>
              </a>

              {/* Instagram Card */}
              <a
                href={USER_INFO.instagram || "https://www.instagram.com/_akhil.aji_?igsh=bDU5aWg0NmJmYXZq"}
                target="_blank"
                rel="noreferrer"
                className="group relative p-6 rounded-xl border border-pink-500/10 bg-pink-950/5 hover:border-pink-500/30 hover:bg-pink-950/10 transition-all duration-300 flex flex-col justify-between align-start text-left gap-6 h-48 cursor-pointer"
              >
                <div className="flex justify-between items-start w-full">
                  <div className="p-3 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400 group-hover:scale-110 transition-transform duration-300">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <ExternalLink className="w-4 h-4 text-pink-400/50 group-hover:text-pink-400 transition-colors" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-pink-500 uppercase tracking-widest block font-medium mb-1">
                    Instagram
                  </span>
                  <h5 className="font-display font-semibold text-lg text-white group-hover:text-pink-300 transition-colors">
                    @_akhil.aji_
                  </h5>
                  
                </div>
              </a>
            </div>

            {/* Direct Call Quick Bar */}
            <div className="p-4 rounded-xl border border-gray-850 bg-gray-905 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <Phone className="w-4 h-4" />
                </span>
                <div className="text-left">
                  <span className="text-[10px] text-gray-500 font-mono block uppercase">Dial</span>
                  <span className="text-xs text-white font-medium">Have an urgent requirement? Dial directly.</span>
                </div>
              </div>
              <a
                href={`tel:${USER_INFO.phone || '8590848467'}`}
                className="px-4 py-2 rounded-lg bg-brand-cyan text-white hover:bg-brand-cyan/80 text-xs font-semibold uppercase tracking-wider text-center transition-colors font-mono cursor-pointer flex items-center justify-center gap-2"
              >
                Just Dial <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
