import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [isPresent, setIsPresent] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPresent(false);
      setTimeout(onComplete, 1000); // Wait for exit animation
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isPresent && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-matador-black overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Text Animation */}
          <div className="relative z-20 text-center">
             <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl font-cinzel text-white tracking-[0.2em]"
             >
                MATADOR
             </motion.h1>
             <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-4 text-matador-gold font-sans text-sm tracking-widest uppercase"
             >
                Les Jamais Égalés
             </motion.p>
          </div>

          {/* Red Cape Swipe Effect */}
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            exit={{ scaleX: 1, originX: 0 }}
            transition={{ duration: 0.8, ease: "circIn" }}
            className="absolute inset-0 bg-matador-red z-10"
            style={{ transformOrigin: "left" }}
          />
          
          {/* Secondary Swipe to reveal content behind (simulated by main app fading in) */}
          <motion.div
             initial={{ scaleX: 0, originX: 0 }}
             exit={{ scaleX: 1, originX: 0 }}
             transition={{ duration: 0.8, delay: 0.2, ease: "circIn" }}
             className="absolute inset-0 bg-matador-black z-10"
             style={{ transformOrigin: "left" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};