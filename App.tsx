import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="bg-matador-black min-h-screen text-white selection:bg-matador-red selection:text-white">
      {/* Texture Noise Overlay for the whole app */}
      <div className="fixed inset-0 bg-noise opacity-[0.04] pointer-events-none z-50 mix-blend-overlay" />
      
      {loading ? (
        <Preloader onComplete={() => setLoading(false)} />
      ) : (
        <main className="flex flex-col w-full">
            <Hero />
            <About />
            <Menu />
            <Gallery />
            <Footer />
        </main>
      )}
    </div>
  );
}

export default App;