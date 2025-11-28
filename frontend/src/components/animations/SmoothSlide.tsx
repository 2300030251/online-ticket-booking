import React from 'react';
import { motion } from 'framer-motion';

interface SmoothSlideProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
}

const SmoothSlide: React.FC<SmoothSlideProps> = ({ 
  children, 
  direction = 'up', 
  delay = 0, 
  duration = 0.8,
  className = ''
}) => {
  const getInitialPosition = () => {
    switch (direction) {
      case 'left':
        return { x: -100, y: 0 };
      case 'right':
        return { x: 100, y: 0 };
      case 'up':
        return { x: 0, y: 50 };
      case 'down':
        return { x: 0, y: -50 };
      default:
        return { x: 0, y: 50 };
    }
  };

  const initialPos = getInitialPosition();

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        x: initialPos.x,
        y: initialPos.y,
        scale: 0.95
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1
      }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.25, 0.46, 0.45, 0.94],
        opacity: { duration: duration * 0.6 },
        scale: { duration: duration * 0.8 }
      }}
    >
      {children}
    </motion.div>
  );
};

export default SmoothSlide;