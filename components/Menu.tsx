import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { MENU_ITEMS, CATEGORIES, EXTRAS } from '../constants';
import { MenuItem } from '../types';
import { Plus } from 'lucide-react';

// --- 3D Tilt Card Component ---
const TiltCard: React.FC<{ item: MenuItem; index: number }> = ({ item, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full h-[450px] cursor-pointer group perspective-1000"
    >
      <div 
        className="absolute inset-0 bg-matador-charcoal/80 backdrop-blur-md border border-white/5 rounded-xl shadow-2xl p-8 flex flex-col justify-between overflow-hidden transition-colors duration-500 group-hover:border-matador-red/50"
        style={{ transform: "translateZ(0px)" }} // Base layer
      >
        {/* Background Highlight */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-matador-red/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-matador-red/20 transition-all duration-500" />

        {/* Header */}
        <div style={{ transform: "translateZ(30px)" }}>
          <div className="flex justify-between items-start mb-2">
            <span className="text-matador-gold text-xs font-bold tracking-widest uppercase">
              {item.tagline}
            </span>
            {item.isSignature && (
                <span className="bg-matador-red text-white text-[10px] px-2 py-1 rounded-sm uppercase tracking-wider font-bold shadow-lg shadow-red-900/50">
                    Signature
                </span>
            )}
          </div>
          <h3 className="text-3xl font-cinzel text-white group-hover:text-matador-red transition-colors duration-300">
            {item.name}
          </h3>
        </div>

        {/* Content */}
        <div style={{ transform: "translateZ(20px)" }} className="space-y-4">
           <p className="text-gray-400 text-sm italic border-l-2 border-matador-gold/30 pl-3">
             "{item.description}"
           </p>
           <ul className="text-gray-300 text-sm space-y-1">
             {item.ingredients.map((ing, i) => (
                <li key={i} className="flex items-center gap-2">
                    <span className="w-1 h-1 bg-matador-gold rounded-full" />
                    {ing}
                </li>
             ))}
           </ul>
        </div>

        {/* Footer / Price */}
        <div 
          style={{ transform: "translateZ(40px)" }}
          className="flex items-end justify-between mt-6 pt-6 border-t border-white/10"
        >
           <div className="text-3xl font-cinzel text-white font-bold">
             {item.price.toFixed(3)} <span className="text-base text-matador-gold font-sans">DT</span>
           </div>
           <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-matador-red hover:text-white transition-all duration-300">
             <Plus size={20} />
           </button>
        </div>
      </div>
    </motion.div>
  );
};

// --- Marquee Component ---
const Marquee: React.FC = () => {
  return (
    <div className="w-full bg-matador-red py-4 overflow-hidden flex whitespace-nowrap border-y border-white/10 relative z-20">
      <motion.div 
        className="flex gap-16 items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        {[...CATEGORIES, ...CATEGORIES, ...CATEGORIES].map((cat, i) => (
            <div key={i} className="flex items-center gap-16">
                <span className="text-black font-cinzel font-bold text-2xl md:text-4xl uppercase tracking-widest opacity-80">
                    {cat}
                </span>
                <span className="text-matador-black">♦</span>
            </div>
        ))}
      </motion.div>
    </div>
  );
}

export const Menu: React.FC = () => {
  return (
    <section id="menu" className="relative bg-[#121212] py-24 overflow-hidden">
      {/* Texture Overlay */}
      <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none" />

      {/* Marquee Header */}
      <div className="mb-20">
         <Marquee />
      </div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-matador-gold font-sans text-sm tracking-[0.3em] uppercase mb-4"
          >
            The Collection
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-cinzel text-white"
          >
            Sandwichs Spéciaux
          </motion.h3>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
           {MENU_ITEMS.map((item, index) => (
             <TiltCard key={item.id} item={item} index={index} />
           ))}
        </div>

        {/* Extras */}
        <div className="mt-20 max-w-2xl mx-auto">
           <h4 className="text-center text-white font-cinzel text-2xl mb-8">Extras</h4>
           <div className="flex flex-wrap justify-center gap-6">
              {EXTRAS.map((extra, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-4 bg-white/5 px-6 py-3 rounded-full border border-white/10"
                  >
                      <span className="text-gray-300 font-sans">{extra.name}</span>
                      <span className="text-matador-gold font-bold">+{extra.price.toFixed(1)}</span>
                  </motion.div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
};