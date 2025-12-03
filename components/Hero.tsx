
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Section from './ui/Section';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 500], [0, 150]);
  const opacityText = useTransform(scrollY, [0, 300], [1, 0]);
  
  const title1 = "DIGITAL";
  const title2 = "ALCHEMIST";

  return (
    <Section className="h-screen min-h-[800px] flex items-center justify-center relative perspective-1000 overflow-hidden">
      
      {/* Background Kinetic Text (Subtle) */}
      <div className="absolute inset-0 flex flex-col justify-center items-center opacity-[0.03] pointer-events-none select-none overflow-hidden">
         <motion.div 
           className="text-[30vw] font-display font-bold whitespace-nowrap leading-none text-white"
           animate={{ x: [-1000, 0] }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
         >
            CREATIVE CREATIVE CREATIVE
         </motion.div>
         <motion.div 
           className="text-[30vw] font-display font-bold whitespace-nowrap leading-none text-white"
           animate={{ x: [0, -1000] }}
           transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
         >
            DEVELOPER DEVELOPER DEVELOPER
         </motion.div>
      </div>

      <div className="flex flex-col items-center justify-center w-full z-10 text-center select-none mix-blend-difference">
        
        {/* Top Tagline */}
        <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: "circOut" }}
            className="mb-8 flex items-center gap-6 text-[10px] md:text-xs font-mono tracking-[0.5em] text-accent uppercase"
        >
            <span className="w-12 h-[2px] bg-accent"></span>
            <span>Est. 2024</span>
            <span className="w-12 h-[2px] bg-accent"></span>
        </motion.div>

        {/* Main Title - Massive & Glitchy */}
        <motion.div 
          style={{ y: yText, opacity: opacityText }}
          className="relative font-display font-black leading-[0.85] tracking-tighter"
        >
          <div className="overflow-hidden">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
              className="text-[15vw] md:text-[16vw] text-white mix-blend-difference hover:text-accent transition-colors duration-500 cursor-default"
            >
              {title1}
            </motion.h1>
          </div>
          
          <div className="overflow-hidden flex justify-center -mt-[2vw]">
             <motion.h1 
               initial={{ y: "-100%" }}
               animate={{ y: 0 }}
               transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1], delay: 0.3 }}
               className="text-[15vw] md:text-[16vw] text-transparent stroke-text text-stroke-white italic"
             >
               {title2}
             </motion.h1>
          </div>
        </motion.div>

        {/* Description */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="max-w-md md:max-w-xl text-xs md:text-sm text-gray-400 leading-relaxed mt-12 font-mono tracking-wide text-center uppercase"
        >
          <p>
            WebGLとクリエイティブエンジニアリングを駆使し、<br />
            記憶に残る没入型デジタル体験を構築する。
          </p>
        </motion.div>
      </div>

      {/* Decorative Lines */}
      <div className="absolute bottom-0 left-8 w-[1px] h-32 bg-gradient-to-t from-white/20 to-transparent" />
      <div className="absolute top-0 right-8 w-[1px] h-32 bg-gradient-to-b from-white/20 to-transparent" />

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer mix-blend-difference z-20"
      >
        <div className="w-[1px] h-24 bg-white/10 relative overflow-hidden">
            <motion.div 
                className="w-full h-1/2 bg-accent absolute top-0"
                animate={{ top: ['-100%', '100%'] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            />
        </div>
      </motion.div>
    </Section>
  );
};

export default Hero;