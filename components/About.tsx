import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative py-32 md:py-48 overflow-hidden bg-matador-black">
      {/* Abstract Background Element (Bull Outline) */}
      <motion.div 
        style={{ y: yBg, opacity: 0.05 }}
        className="absolute top-0 right-0 w-full md:w-1/2 h-full pointer-events-none"
      >
         <svg viewBox="0 0 200 200" className="w-full h-full fill-white">
            <path d="M40,100 Q100,20 160,100 T200,180" stroke="white" strokeWidth="2" fill="none" />
         </svg>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
        
        {/* Image Composition */}
        <motion.div 
          style={{ opacity }}
          className="w-full md:w-1/2 relative"
        >
          <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-white/10">
             <img 
                src="https://images.unsplash.com/photo-1599021406642-1436df4035a4?q=80&w=1939&auto=format&fit=crop" 
                alt="Matador Silhouette" 
                className="w-full h-full object-cover filter grayscale contrast-125 hover:scale-105 transition-transform duration-700 ease-out"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-matador-black via-transparent to-transparent opacity-80" />
          </div>
          
          {/* Floating Badge */}
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="absolute -bottom-8 -right-8 bg-matador-gold text-matador-black p-6 rounded-full w-32 h-32 flex items-center justify-center font-cinzel font-bold text-center border-4 border-matador-black z-20 shadow-2xl"
          >
            Since <br/> 2018
          </motion.div>
        </motion.div>

        {/* Text Content */}
        <div className="w-full md:w-1/2">
          <motion.h2 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-matador-gold font-cinzel text-xl tracking-widest mb-4"
          >
            The Legacy
          </motion.h2>
          
          <motion.h3
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight"
          >
            Where Spanish Boldness Meets <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-matador-red to-red-800">
              Tunisian Heat
            </span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-400 font-sans text-lg leading-relaxed mb-8"
          >
            At Matador, we don't just serve food; we craft experiences. Inspired by the precision of the bullfighter and the generous soul of Tunisian street cuisine, our sandwiches are built to be legendary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex gap-8 border-t border-white/10 pt-8"
          >
            <div>
              <span className="block text-3xl font-cinzel text-white">20k</span>
              <span className="text-sm text-gray-500 uppercase tracking-wider">Happy Guests</span>
            </div>
            <div>
              <span className="block text-3xl font-cinzel text-white">100%</span>
              <span className="text-sm text-gray-500 uppercase tracking-wider">Authentic Taste</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};