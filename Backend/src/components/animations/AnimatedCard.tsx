import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedCardProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

const AnimatedCard: React.FC<AnimatedCardProps> = ({ children, delay = 0, className = '' }) => {
  return (
    <motion.div
      className={className}
      initial={{ 
        opacity: 0, 
        scale: 0.9,
        y: 40
      }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        y: 0
      }}
      transition={{ 
        duration: 0.6, 
        delay: delay,
        ease: [0.43, 0.13, 0.23, 0.96],
        opacity: { duration: 0.4 },
        scale: { duration: 0.5 },
        y: { duration: 0.6 }
      }}
      whileHover={{ 
        scale: 1.03,
        y: -8,
        boxShadow: "0px 20px 40px rgba(0, 0, 0, 0.15)",
        transition: { 
          duration: 0.4,
          ease: [0.43, 0.13, 0.23, 0.96]
        }
      }}
      whileTap={{
        scale: 0.98,
        transition: { duration: 0.2 }
      }}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedCard;