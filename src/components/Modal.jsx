import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useLowData } from '../hooks/useLowData';

export function Modal({ isOpen, onClose, children, title, className = '' }) {
  const { lowDataMode } = useLowData();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (lowDataMode) {
    return (
      <div 
        onClick={handleBackdropClick}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      >
        <div className={`relative w-full max-w-lg rounded-2xl bg-[#09090A] border border-brand-border p-6 shadow-2xl ${className}`}>
          <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-4">
            <h3 className="text-lg font-semibold text-white tracking-tight">{title}</h3>
            <button onClick={onClose} className="text-brand-textMuted hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div>{children}</div>
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className={`relative w-full max-w-lg rounded-2xl bg-[#09090A] border border-brand-border p-6 shadow-2xl z-10 ${className}`}
      >
        <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-4">
          <h3 className="text-lg font-semibold text-white tracking-tight">{title}</h3>
          <button onClick={onClose} className="text-brand-textMuted hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div>{children}</div>
      </motion.div>
    </div>
  );
}
