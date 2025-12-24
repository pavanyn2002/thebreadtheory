
import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-charcoal/90 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center cursor-pointer group">
          <Logo className={`transition-all duration-300 ${isScrolled ? 'w-12 h-12' : 'w-16 h-16'} group-hover:scale-105`} />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 items-center">
            {['Story', 'Menu', 'Location', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href="#" 
                  className="text-sm font-bold uppercase tracking-widest text-cream/80 hover:text-gold transition-colors duration-300 relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
            ))}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden text-cream cursor-pointer hover:text-gold" onClick={toggleMenu}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isMobileMenuOpen ? '100vh' : 0, opacity: isMobileMenuOpen ? 1 : 0 }}
        className="md:hidden absolute top-0 left-0 w-full bg-charcoal overflow-hidden flex flex-col items-center justify-center space-y-8 z-40"
      >
          <div className="absolute top-6 right-6 text-cream cursor-pointer" onClick={toggleMenu}>
              <X size={32} />
          </div>
          {['Story', 'Menu', 'Location', 'Contact'].map((item) => (
              <a 
                key={item} 
                href="#" 
                onClick={toggleMenu}
                className="text-2xl font-serif font-bold text-cream hover:text-gold"
              >
                {item}
              </a>
          ))}
      </motion.div>
    </motion.nav>
  );
};

export default Navbar;
