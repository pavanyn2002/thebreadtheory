
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MenuItem } from '../types';
import Logo from './Logo';

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ 
        y: -5,
        transition: { duration: 0.3 }
      }}
      className="group relative flex flex-col rounded-xl border border-white/10 bg-white/5 backdrop-blur-md shadow-lg overflow-hidden h-[420px] transform-gpu"
    >
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden bg-charcoal-light flex items-center justify-center">
        {!imgError ? (
          <motion.img 
            src={item.image} 
            alt={item.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-charcoal-light to-[#2a2a2a] flex items-center justify-center opacity-50">
             <Logo className="w-16 h-16 opacity-20" />
          </div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-90" />
        
        {/* Price Tag Overlay */}
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full border border-gold/30">
          <span className="text-gold font-bold font-serif">{item.price}</span>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="relative z-10 p-6 flex flex-col flex-grow">
        <div className="mb-3">
           <h3 className="text-xl font-serif font-bold text-cream group-hover:text-gold transition-colors duration-300 leading-tight">
            {item.name}
           </h3>
        </div>
        
        <p className="text-sm text-cream-dim leading-relaxed font-sans font-light flex-grow">
          {item.description}
        </p>

        <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between opacity-60 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-2 h-2 rounded-full bg-gold shadow-[0_0_8px_rgba(197,160,89,0.8)]" />
        </div>
      </div>
    </motion.div>
  );
};

export default MenuCard;
