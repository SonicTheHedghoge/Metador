import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const IMAGES = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop", // Restaurant interior dark
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop", // Food shot
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop", // Chef vibe
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop", // Plating
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop"  // Exterior vibe
];

export const Gallery: React.FC = () => {
    const carouselRef = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(0);

    useEffect(() => {
        if (carouselRef.current) {
            setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
        }
    }, []);

    return (
        <section className="py-24 bg-matador-black overflow-hidden relative">
            <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
                <div>
                    <h2 className="text-4xl md:text-5xl font-cinzel text-white mb-2">The Vibe</h2>
                    <div className="h-1 w-20 bg-matador-gold" />
                </div>
                <div className="hidden md:block text-gray-500 text-sm uppercase tracking-widest">
                    Drag to Explore
                </div>
            </div>

            <motion.div 
                ref={carouselRef} 
                className="cursor-grab active:cursor-grabbing overflow-hidden pl-6 md:pl-24"
            >
                <motion.div 
                    drag="x" 
                    dragConstraints={{ right: 0, left: -width }}
                    className="flex gap-8"
                >
                    {IMAGES.map((src, index) => (
                        <motion.div 
                            key={index} 
                            className="relative min-w-[300px] h-[400px] md:min-w-[500px] md:h-[600px] rounded-sm overflow-hidden group"
                        >
                            <img 
                                src={src} 
                                alt={`Gallery ${index}`} 
                                className="w-full h-full object-cover pointer-events-none filter grayscale-[30%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60" />
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    );
};