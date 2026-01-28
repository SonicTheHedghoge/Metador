import React from 'react';
import { MapPin, Clock, Facebook, Instagram, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  const currentMonth = new Date().getMonth();
  const isSummer = currentMonth >= 5 && currentMonth <= 8; // June to Sept approx

  return (
    <footer className="bg-[#0a0a0a] pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
            
            {/* Brand */}
            <div>
                <h2 className="text-3xl font-cinzel text-white mb-6">MATADOR</h2>
                <p className="text-gray-400 font-sans leading-relaxed mb-6">
                    A culinary destination in Sfax, bringing the fire of Spain and the warmth of Tunisia to your plate.
                </p>
                <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-matador-red transition-colors duration-300">
                        <Facebook size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-matador-red transition-colors duration-300">
                        <Instagram size={18} />
                    </a>
                </div>
            </div>

            {/* Hours */}
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <Clock className="text-matador-gold" />
                    <h3 className="text-xl font-cinzel text-white">Opening Hours</h3>
                </div>
                <div className="space-y-4 text-gray-400">
                    <div className="flex justify-between border-b border-white/10 pb-2">
                        <span>Season</span>
                        <span className={`uppercase font-bold ${isSummer ? 'text-matador-gold' : 'text-gray-500'}`}>
                            {isSummer ? 'Summer' : 'Winter'}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span>Mon - Sat</span>
                        <span className="text-white">
                            11:00 - {isSummer ? '23:00' : '22:00'}
                        </span>
                    </div>
                    <div className="flex justify-between text-red-500">
                        <span>Sunday</span>
                        <span>Closed</span>
                    </div>
                    
                    <div className="mt-4 flex items-center gap-2 text-sm">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        <span className="text-green-500 font-bold tracking-wide">Open Now</span>
                    </div>
                </div>
            </div>

            {/* Location */}
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <MapPin className="text-matador-gold" />
                    <h3 className="text-xl font-cinzel text-white">Location</h3>
                </div>
                <p className="text-gray-400 mb-6">Sfax, Tunisia</p>
                {/* Styled Map Placeholder */}
                <div className="w-full h-48 bg-white/5 rounded-lg overflow-hidden relative group cursor-pointer border border-white/10">
                    <div className="absolute inset-0 bg-matador-charcoal flex items-center justify-center group-hover:bg-matador-charcoal/80 transition-colors">
                        <span className="text-matador-gold font-cinzel text-sm tracking-widest border border-matador-gold px-4 py-2">
                            View on Google Maps
                        </span>
                    </div>
                    <img 
                        src="https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/10.7602,34.7406,13,0/600x300?access_token=YOUR_TOKEN" 
                        alt="Map of Sfax" 
                        className="w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-opacity" 
                        // Fallback purely visual since no API key
                    />
                </div>
            </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-gray-600 text-sm flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} Matador Restaurant. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Designed for Impact.</p>
        </div>
      </div>
    </footer>
  );
};