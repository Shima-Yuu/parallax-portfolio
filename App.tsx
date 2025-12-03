
import React from 'react';
import Scene from './components/Scene';
import Hero from './components/Hero';
import About from './components/About';
import Works from './components/Works';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { useInertiaScroll } from './hooks/useInertiaScroll';

const App: React.FC = () => {
  // 慣性スクロールを適用
  useInertiaScroll();
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'auto' });
    }
  };

  return (
    <main className="relative w-full text-white bg-transparent selection:bg-accent selection:text-white">
      {/* 3D Background - Fixed & Interactive */}
      <Scene />

      {/* Navigation Header */}
      <header className="fixed top-0 left-0 w-full z-50 px-8 py-8 flex justify-between items-center pointer-events-none mix-blend-difference">
        <div 
            className="font-display font-bold text-2xl tracking-widest pointer-events-auto cursor-pointer" 
            onClick={() => window.scrollTo({top: 0, behavior: 'auto'})}
        >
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
            className="md:hidden text-xs font-bold uppercase pointer-events-auto border border-white/20 px-4 py-2 rounded-full backdrop-blur-md bg-black/20" 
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
