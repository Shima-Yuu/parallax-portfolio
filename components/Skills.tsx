
import React from 'react';
import { motion } from 'framer-motion';
import Section from './ui/Section';
import { SKILLS } from '../constants';

const MarqueeItem = ({ children, outline = false }: { children: React.ReactNode, outline?: boolean }) => (
  <div className="flex items-center gap-8 md:gap-16 mx-4 md:mx-8 select-none">
    <span className={`text-5xl md:text-8xl font-display font-bold uppercase tracking-tighter transition-all duration-300 ${outline ? 'text-transparent stroke-text text-stroke-white opacity-30' : 'text-white'}`}>
      {children}
    </span>
    <span className="text-accent text-2xl">/</span>
  </div>
);

const Skills: React.FC = () => {
  return (
    <Section id="skills" className="py-24 md:py-48 overflow-visible relative z-20">
       <div className="w-full">
         <div className="max-w-7xl mx-auto px-4 md:px-12 mb-20 relative z-10 flex flex-col md:flex-row items-end justify-between gap-8">
            <div>
                <div className="text-xs font-mono text-accent mb-4 tracking-widest uppercase">[ 03 — Stack ]</div>
                <h2 className="font-display text-4xl md:text-6xl font-bold">CAPABILITIES</h2>
            </div>
            <p className="max-w-md text-gray-400 text-sm leading-relaxed mb-2">
                クリエイティブコーディングから堅牢なバックエンドシステムまで、<br className="hidden md:block"/>
                最新の技術スタックを駆使してアイデアを具現化します。
            </p>
         </div>

         {/* 3D Tilted Marquee Container */}
         <div className="relative py-12 md:py-20 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-y-[-2deg] transform-gpu border-y border-white/5">
             
             {/* Marquee 1 */}
             <div className="relative flex overflow-x-hidden mb-8 opacity-90">
                <motion.div 
                    className="flex whitespace-nowrap"
                    animate={{ x: [0, -1000] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
                >
                    {[...SKILLS, ...SKILLS].map((skill, i) => (
                        <MarqueeItem key={`row1-${i}`} outline={i % 2 !== 0}>{skill.name}</MarqueeItem>
                    ))}
                </motion.div>
             </div>

             {/* Marquee 2 */}
             <div className="relative flex overflow-x-hidden opacity-60">
                <motion.div 
                    className="flex whitespace-nowrap"
                    animate={{ x: [-1000, 0] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
                >
                    {[...SKILLS.reverse(), ...SKILLS].map((skill, i) => (
                        <MarqueeItem key={`row2-${i}`} outline={i % 2 === 0}>{skill.name}</MarqueeItem>
                    ))}
                </motion.div>
             </div>
         </div>
         
         {/* Tag Grid */}
         <div className="mt-32 max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
             {["Performance", "Accessibility", "SEO", "Responsive", "WebGL", "Shaders", "Physics", "Audio"].map((item, i) => (
                 <motion.div 
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="relative bg-surface/50 border border-white/10 p-6 flex flex-col justify-between aspect-square hover:bg-white hover:text-black transition-colors duration-500 group cursor-default overflow-hidden"
                 >
                     <div className="text-accent group-hover:text-black text-xs font-mono mb-auto">0{i+1}</div>
                     
                     <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-accent/20 to-transparent rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500" />

                     <span className="text-sm md:text-base font-bold tracking-wider uppercase group-hover:translate-x-1 transition-transform duration-300 z-10">{item}</span>
                 </motion.div>
             ))}
         </div>
       </div>
    </Section>
  );
};

export default Skills;
