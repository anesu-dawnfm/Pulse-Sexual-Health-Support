import React from 'react';
import { motion } from 'framer-motion';
import { useLowData } from '../hooks/useLowData';

export function Card({ children, className = '', hover = true, delay = 0, ...props }) {
  const { lowDataMode } = useLowData();

  const baseStyles = 'glass-panel rounded-2xl p-6 transition-all duration-300';
  const hoverStyles = hover ? 'glass-panel-hover' : '';

  const Component = lowDataMode ? 'div' : motion.div;
  const animationProps = lowDataMode ? {} : {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay: delay, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <Component
      className={`${baseStyles} ${hoverStyles} ${className}`}
      {...animationProps}
      {...props}
    >
      {children}
    </Component>
  );
}
