import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import { CategoryId } from './types';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('savory-toast');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial asset loading/baking time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const scrollToMenu = (category: string) => {
    // Since we now pass the exact CategoryId from Hero, we can just cast it.
    // Fallback included just in case.
    setActiveCategory((category as CategoryId) || 'savory-toast');
    
    const menuSection = document.getElementById('menu-showcase');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      <div className="bg-charcoal min-h-screen text-cream selection:bg-gold selection:text-charcoal font-sans">
        <Navbar />
        <Hero onScrollToSection={scrollToMenu} />
        <MenuSection 
          id="menu-showcase" 
          activeCategory={activeCategory} 
          setActiveCategory={setActiveCategory} 
        />
        <Footer />
      </div>
    </>
  );
};

export default App;