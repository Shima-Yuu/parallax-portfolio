import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Scene from './Scene';
import Hero from './Hero';
import About from './About';
import Works from './Works';
import Skills from './Skills';
import Contact from './Contact';

const App: React.FC = () => {
  // Initialize Smooth Scroll with "Heavy" feel
  useEffect(() => {
    const lenis = new Lenis({
      duration: 2.5, // Increased duration for "sluggish/heavy" feel
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential easing
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8, // Reduced multiplier to make it feel heavier
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Make sure we start at the top
    window.scrollTo(0, 0);

    return () => {
      lenis.destroy();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="relative w-full text-white bg-transparent selection:bg-accent selection:text-white">
      {/* 3D Background - Fixed & Interactive */}
      <Scene />

      {/* Navigation Header */}
      <header className="fixed top-0 left-0 w-full z-50 px-8 py-8 flex justify-between items-center pointer-events-none mix-blend-difference">
        <div className="font-display font-bold text-2xl tracking-widest pointer-events-auto cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          LUMINA
        </div>
        <nav className="hidden md:flex gap-10 text-xs font-bold tracking-widest pointer-events-auto">
          {['About', 'Works', 'Skills', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="relative group overflow-hidden"
            >
              <span className="block translate-y-0 group-hover:-translate-y-full transition-transform duration-300 ease-in-out">{item.toUpperCase()}</span>
              <span className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out text-accent">{item.toUpperCase()}</span>
            </button>
          ))}
        </nav>
        <button 
            className="md:hidden text-xs font-bold uppercase pointer-events-auto border border-white/20 px-4 py-2 rounded-full" 
            onClick={() => scrollToSection('contact')}
        >
          Contact
        </button>
      </header>

      {/* Content Wrapper */}
      <div className="relative z-10 w-full flex flex-col">
        <Hero />
        <About />
        <Works />
        <Skills />
        <Contact />
      </div>
    </main>
  );
};

export default App;