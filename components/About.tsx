import React from 'react';
import { motion } from 'framer-motion';
import Section from './ui/Section';

const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } }
  };

  return (
    <Section id="about" className="min-h-screen py-32 z-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
        
        {/* Sticky Sidebar */}
        <div className="md:col-span-4 relative h-full">
          <div className="md:sticky md:top-32">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
                <div className="text-xs font-mono text-accent mb-4 tracking-widest uppercase">[ 01 — Who I Am ]</div>
                <h2 className="font-display text-5xl md:text-7xl font-bold leading-none mb-8">
                ABOUT <br />
                <span className="text-transparent stroke-text text-stroke-white hover:text-white transition-colors duration-500">ME</span>
                </h2>
                <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
                    東京を拠点に、世界中で活動中。デザインとテクノロジーの架け橋として。
                </p>
            </motion.div>
          </div>
        </div>

        {/* Content Column */}
        <div className="md:col-span-8 flex flex-col gap-24 pt-12 md:pt-32">
          
          {/* Main Statement */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-20%" }}
            className="text-2xl md:text-5xl leading-[1.2] font-light text-gray-400"
          >
             {["美学とパフォーマンスを融合させ", "ハイエンドなデジタルソリューションを創出する。", "デザインの原則に基づき、", "コードによって命を吹き込む。"].map((line, i) => (
                 <div key={i} className="overflow-hidden">
                     <motion.p variants={itemVariants} className="text-white">{line}</motion.p>
                 </div>
             ))}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-gray-400 leading-relaxed font-light">
            <motion.div
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
            >
              <h3 className="text-white font-display text-xl mb-6 flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  Engineering
              </h3>
              <p>
                Reactエコシステムを専門とし、スケーラブルなフロントエンドアーキテクチャを構築します。
                ヘッドレスCMSの統合から複雑なWebGLシーンまで、あらゆるデバイスで60fpsの滑らかな体験を提供することに注力しています。
              </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-white font-display text-xl mb-6 flex items-center gap-3">
                   <span className="w-2 h-2 bg-accent rounded-full"></span>
                   Design
              </h3>
              <p>
                美しさは後付けではありません。ピクセル単位の完璧さと流れるようなモーションを信条としています。
                すべてのインタラクションは、ユーザーを導き、魅力的なストーリーを語るために緻密に計算されています。
              </p>
            </motion.div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-16">
             {[
                { label: "Experience", value: "5+ Years" },
                { label: "Projects", value: "40+" },
                { label: "Awards", value: "12" },
                { label: "Coffee", value: "∞" }
             ].map((stat, i) => (
                 <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (i * 0.1), type: "spring" }}
                    className="text-center md:text-left group cursor-default"
                 >
                     <div className="font-display text-4xl md:text-5xl font-bold text-white mb-2 group-hover:text-accent transition-colors duration-300">{stat.value}</div>
                     <div className="text-[10px] font-mono uppercase tracking-widest text-gray-500">{stat.label}</div>
                 </motion.div>
             ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;