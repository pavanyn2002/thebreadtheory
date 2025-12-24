
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import ThreeBackground from './ThreeBackground';
import { HERO_SLIDES } from '../constants';

interface HeroProps {
  onScrollToSection: (category: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onScrollToSection }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const currentSlide = HERO_SLIDES[currentIndex];

  const handleHeroClick = () => {
    onScrollToSection(currentSlide.targetCategory);
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden cursor-pointer group" onClick={handleHeroClick}>
      {/* Pass currentIndex to sync 3D animation */}
      <ThreeBackground activeIndex={currentIndex} />

      {/* Dynamic Background Image Layer with Crossfade */}
      <AnimatePresence mode="popLayout">
         <motion.div 
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.4, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 z-0 bg-cover bg-center"
         >
            <img 
              src={currentSlide.image} 
              alt="Hero Background" 
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback to transparent if image is missing to show 3D background clearly
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
         </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-charcoal/40 to-black/80 z-0 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 text-center">
        <AnimatePresence mode='wait'>
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <h2 className="text-gold tracking-widest uppercase text-sm md:text-base font-bold mb-4 font-sans">
              Welcome to The Bread Theory
            </h2>
            <h1 className="text-5xl md:text-8xl font-serif font-bold text-cream mb-6 drop-shadow-2xl">
              {currentSlide.title}
            </h1>
            <p className="text-xl md:text-2xl text-cream-dim font-sans max-w-2xl font-light italic">
              {currentSlide.subtitle}
            </p>
            
            <div className="mt-8 flex items-center justify-center space-x-2 text-gold/80 group-hover:text-gold transition-colors duration-300">
               <span className="text-sm uppercase tracking-widest font-bold">Discover Menu</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <motion.div 
        className="absolute bottom-8 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <ArrowDown className="text-gold w-8 h-8 md:w-10 md:h-10 opacity-80" />
      </motion.div>

      {/* Progress Indicators */}
      <div className="absolute bottom-8 left-8 md:left-12 flex space-x-3 z-20">
        {HERO_SLIDES.map((slide, index) => (
          <div 
            key={slide.id}
            className={`h-1 rounded-full transition-all duration-500 ${index === currentIndex ? 'w-8 bg-gold' : 'w-2 bg-white/30'}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
