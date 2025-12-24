
import React from 'react';
import { motion } from 'framer-motion';
import BreadLoader from './BreadLoader';
import Logo from './Logo';

const LoadingScreen: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-charcoal flex flex-col items-center justify-center"
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-8"
      >
          <Logo className="w-48 h-48 md:w-64 md:h-64" />
      </motion.div>
      
      <BreadLoader />
    </motion.div>
  );
};

export default LoadingScreen;
