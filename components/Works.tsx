
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useVelocity, MotionValue } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Section from './ui/Section';
import { PROJECTS } from '../constants';

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group relative w-full mb-16 md:mb-32 cursor-pointer"
        >
            <div className="relative overflow-hidden aspect-[3/4] md:aspect-[4/5] bg-surface/50 border border-white/5 rounded-sm">
                
                {/* Image */}
                <div className="w-full h-full overflow-hidden">
                    <motion.img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover opacity-70 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-[0.22,1,0.36,1]"
                    />
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
            </div>

            <div className="mt-4 flex justify-between items-end border-b border-white/10 pb-4">
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-mono text-accent tracking-[0.2em] uppercase">0{project.id} — {project.category}</span>
                    <h3 className="text-2xl md:text-3xl font-display font-bold uppercase text-white group-hover:text-accent transition-colors duration-300">{project.title}</h3>
                </div>
                <div className="p-2 border border-white/20 rounded-full group-hover:bg-white group-hover:border-white transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 text-white group-hover:text-black" />
                </div>
            </div>
            <p className="mt-2 text-xs text-gray-400 line-clamp-2 max-w-sm">{project.description}</p>
        </motion.div>
    )
}

const Works: React.FC = () => {
  const containerRef = useRef(null);
  const { scrollYProgress, scrollY } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Velocity Skew Logic
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const skewVelocity = useTransform(smoothVelocity, [-1000, 1000], [-2, 2]); // Subtle skew

  const columnOneProjects = PROJECTS.filter((_, i) => i % 2 === 0);
  const columnTwoProjects = PROJECTS.filter((_, i) => i % 2 !== 0);

  // Parallax: More controlled values to prevent overlapping next section or cutting off
  // Column 1 moves slightly up, Column 2 moves slightly down/slower to create stagger
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]); 
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <Section id="works" className="py-24 relative z-10">
      <div className="mb-24 relative px-4 md:px-0">
        <h2 className="font-display text-5xl md:text-8xl font-bold leading-[0.9]">
            SELECTED <br />
            <span className="text-transparent stroke-text text-stroke-white opacity-50 ml-8 md:ml-24">WORKS</span>
        </h2>
      </div>

      <motion.div 
        ref={containerRef} 
        className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 w-full max-w-6xl mx-auto px-4"
        style={{ skewY: skewVelocity }}
      >
        <motion.div style={{ y: y1 }} className="flex flex-col">
            {columnOneProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
            ))}
        </motion.div>
        
        <motion.div style={{ y: y2 }} className="flex flex-col pt-0 md:pt-32">
             {columnTwoProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
            ))}
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default Works;
