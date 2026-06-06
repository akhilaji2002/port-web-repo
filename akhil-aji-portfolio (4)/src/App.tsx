/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#030712] min-h-screen text-gray-100 font-sans selection:bg-brand-cyan/35 selection:text-white antialiased overflow-x-hidden">
      
      {/* Absolute top grid mesh layer shared globally */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.01]" 
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Primary Navigation bar */}
      <Header />

      {/* Main Sections flow */}
      <main className="relative flex flex-col w-full z-20">
        
        {/* Hero Area */}
        <Hero />

        {/* Biography / Philosophy & Milestones */}
        <About />

        {/* Projects Filter block & detailed inspect drawer */}
        <Projects />

        {/* Visual Skills charts gauge matrix */}
        <Skills />

        {/* Interactive Contact Form panel */}
        <Contact />

      </main>

      {/* Footer Core */}
      <Footer />

    </div>
  );
}
