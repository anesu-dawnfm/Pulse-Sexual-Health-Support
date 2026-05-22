import React from 'react';
import { motion } from 'framer-motion';
import { useLowData } from '../hooks/useLowData';

export function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const { lowDataMode } = useLowData();

  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 outline-none focus:ring-1 focus:ring-white/50 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-white text-black hover:bg-zinc-200 hover:shadow-[0_0_15px_rgba(255,255,255,0.25)]',
    secondary: 'bg-brand-card text-white border border-brand-border hover:bg-brand-cardHover hover:border-brand-borderMuted',
    accent: 'bg-transparent text-white border border-white/20 hover:border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] relative overflow-hidden',
    ghost: 'bg-transparent text-brand-textMuted hover:text-white hover:bg-brand-card/40',
    danger: 'bg-brand-red text-white hover:bg-red-600',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs rounded-lg',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3.5 text-base rounded-2xl',
  };

  const Component = lowDataMode ? 'button' : motion.button;
  const animationProps = lowDataMode ? {} : {
    whileHover: { scale: 1.01 },
    whileTap: { scale: 0.99 }
  };

  return (
    <Component
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...animationProps}
      {...props}
    >
      {children}
    </Component>
  );
}
