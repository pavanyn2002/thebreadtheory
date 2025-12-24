import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MenuItem, CategoryId } from '../types';
import { MENU_ITEMS } from '../constants';
import MenuCard from './MenuCard';
import BreadLoader from './BreadLoader';
import { 
  Sandwich, 
  UtensilsCrossed, 
  Pizza, 
  Coffee, 
  Layers, 
  CircleDot, 
  Croissant,
  CupSoda 
} from 'lucide-react';

interface MenuSectionProps {
  id: string;
  activeCategory: CategoryId;
  setActiveCategory: (category: CategoryId) => void;
}

const categories: { id: CategoryId; label: string; icon: React.ReactNode }[] = [
  { id: 'savory-toast', label: 'Savory Toasts', icon: <Sandwich className="w-5 h-5" /> },
  { id: 'sweet-toast', label: 'Sweet Toasts', icon: <Croissant className="w-5 h-5" /> },
  { id: 'jumbo', label: 'Jumbo', icon: <Layers className="w-5 h-5" /> },
  { id: 'rolls-wraps', label: 'Wraps & Rolls', icon: <UtensilsCrossed className="w-5 h-5" /> },
  { id: 'toasties', label: 'Toasties', icon: <Pizza className="w-5 h-5" /> },
  { id: 'korean-buns', label: 'Korean Buns', icon: <CircleDot className="w-5 h-5" /> },
  { id: 'donuts', label: 'Donuts', icon: <Coffee className="w-5 h-5" /> }, // Coffee icon often goes with donuts
  { id: 'juices', label: 'Healthy Juices', icon: <CupSoda className="w-5 h-5" /> },
];

const MenuSection: React.FC<MenuSectionProps> = ({ id, activeCategory, setActiveCategory }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id={id} className="py-24 px-4 min-h-screen bg-charcoal relative">
      <div className="max-w-7xl mx-auto" ref={containerRef}>
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-gold uppercase tracking-[0.2em] text-sm font-bold mb-3">Our Collection</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-cream">Curated Flavors</h3>
          <div className="w-24 h-1 bg-gold mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`
                relative px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300 border border-transparent
                ${activeCategory === cat.id 
                  ? 'bg-gold text-charcoal font-bold shadow-[0_0_20px_rgba(197,160,89,0.3)]' 
                  : 'bg-white/5 text-cream-dim hover:bg-white/10 hover:text-white hover:border-white/20'}
              `}
            >
              {cat.icon}
              <span className="uppercase tracking-wide text-sm whitespace-nowrap">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredItems.map((item) => (
             <MenuCard key={item.id} item={item} />
          ))}
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="flex justify-center py-20">
            <BreadLoader />
          </div>
        )}
      </div>
      
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};

export default MenuSection;