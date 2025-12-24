
import React from 'react';
import { motion } from 'framer-motion';

const BreadLoader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center pt-8">
      <div className="relative w-32 h-32 flex items-end justify-center">
        {/* Bouncing Bread Loaf (Matching Refined Logo 'B') */}
        <motion.svg
          width="100"
          height="100"
          viewBox="0 0 100 160"
          className="overflow-visible"
        >
          <motion.g
            initial={{ y: 0, scaleY: 1 }}
            animate={{ 
              y: [0, -50, 0, 0],
              scaleY: [1, 1.1, 0.85, 1], // Squash and stretch effect
              scaleX: [1, 0.9, 1.15, 1]
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.4, 0.85, 1]
            }}
            style={{ originY: 1 }}
          >
             {/* The refined artisan 'B' path from the logo */}
            <path 
              d="M 15,0 L 55,0 C 85,0 98,18 98,45 C 98,62 88,75 75,80 C 88,85 98,98 98,122 C 98,150 82,160 55,160 L 15,160 C 5,160 0,150 0,135 L 0,25 C 0,10 5,0 15,0 Z" 
              fill="#C5A059" 
            />
            {/* Scores - Inset to look baked-in */}
            <line x1="22" y1="42" x2="48" y2="18" stroke="#18181b" strokeWidth="6" strokeLinecap="round" />
            <line x1="22" y1="75" x2="48" y2="51" stroke="#18181b" strokeWidth="6" strokeLinecap="round" />
            <line x1="22" y1="108" x2="48" y2="84" stroke="#18181b" strokeWidth="6" strokeLinecap="round" />
            <line x1="22" y1="141" x2="48" y2="117" stroke="#18181b" strokeWidth="6" strokeLinecap="round" />
          </motion.g>
        </motion.svg>
        
        {/* Shadow */}
        <motion.div 
            className="absolute -bottom-2 w-20 h-3 bg-gold/30 rounded-full blur-md"
            animate={{ 
                scale: [1, 0.6, 1, 1],
                opacity: [0.6, 0.3, 0.6, 0.6]
            }}
            transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.4, 0.85, 1]
            }}
        />
      </div>

      <motion.p 
        className="mt-8 text-gold text-xs uppercase tracking-[0.4em] font-bold"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Toasting to Perfection...
      </motion.p>
    </div>
  );
};

export default BreadLoader;
