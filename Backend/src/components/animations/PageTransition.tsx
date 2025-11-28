import React from 'react';
import { motion } from 'framer-motion';

interface PageTransitionProps {
  children: React.ReactNode;
}

const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        y: 30,
        scale: 0.98
      }}
      animate={{ 
        opacity: 1, 
        y: 0,
        scale: 1
      }}
      exit={{ 
        opacity: 0, 
        y: -30,
        scale: 0.98
      }}
      transition={{ 
        duration: 0.6, 
        ease: [0.43, 0.13, 0.23, 0.96],
        opacity: { duration: 0.4 },
        scale: { duration: 0.5 }
      }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;