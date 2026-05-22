import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLowData } from '../hooks/useLowData';

const directionOffsets = {
  up: { y: 30, x: 0 },
  down: { y: -30, x: 0 },
  left: { y: 0, x: -30 },
  right: { y: 0, x: 30 },
};

export function ScrollReveal({ children, delay = 0, direction = 'up', className = '', once = true }) {
  const { lowDataMode } = useLowData();
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: '-60px' });

  if (lowDataMode) {
    return <div ref={ref} className={className}>{children}</div>;
  }

  const offset = directionOffsets[direction] || directionOffsets.up;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: offset.x, y: offset.y }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
