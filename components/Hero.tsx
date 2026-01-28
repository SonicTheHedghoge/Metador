import React from 'react';
import { motion } from 'framer-motion';
import { MagneticButton } from './ui/MagneticButton';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    menuSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
            src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop"
            alt="Grilling Meat Background"
            className="w-full h-full object-cover opacity-60 scale-105 animate-slow-zoom" 
            style={{ animation: 'pulse 20s infinite alternate' }} // Simulating slow zoom/pulse
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-matador-black" />
        <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Animated Line Drawing Logo Effect (Simulated) */}
        <motion.div
          initial={{ opacity: 0, pathLength: 0 }}
          animate={{ opacity: 1, pathLength: 1 }}
          transition={{ duration: 2 }}
          className="mb-8 flex justify-center"
        >
             {/* Abstract Bull/M Logo Shape */}
             <svg width="120" height="120" viewBox="0 0 100 100" className="stroke-matador-gold fill-transparent stroke-2">
                <motion.path
                    d="M 10 30 Q 50 5 90 30 L 90 70 L 50 95 L 10 70 Z"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                />
                 <motion.path
                    d="M 30 45 L 50 65 L 70 45"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                />
             </svg>
        </motion.div>

        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-cinzel text-5xl md:text-8xl font-bold text-white mb-4 tracking-tight"
        >
          Les Jamais Égalés
        </motion.h1>

        <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="h-1 w-24 bg-matador-red mx-auto mb-6"
        />

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-sans text-lg md:text-xl text-gray-300 mb-10 tracking-widest uppercase"
        >
          Fusion of Spanish Soul <span className="text-matador-gold">&</span> Tunisian Flavor
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
            <MagneticButton onClick={scrollToMenu}>
                Explore the Menu
            </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <ArrowDown size={32} />
      </motion.div>
    </section>
  );
};