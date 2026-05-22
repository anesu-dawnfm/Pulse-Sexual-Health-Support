import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useLowData } from '../hooks/useLowData';

export function Toast({ message, type = 'success', isOpen, onClose, duration = 4000 }) {
  const { lowDataMode } = useLowData();

  useEffect(() => {
    if (isOpen && duration) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, duration, onClose]);

  if (!isOpen) return null;

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-brand-green" />,
    error: <AlertTriangle className="w-5 h-5 text-brand-red" />,
    info: <Info className="w-5 h-5 text-brand-accent" />,
  };

  const borderColors = {
    success: 'border-brand-green/30',
    error: 'border-brand-red/30',
    info: 'border-white/20',
  };

  if (lowDataMode) {
    return (
      <div className={`fixed bottom-20 left-4 right-4 md:left-auto md:right-6 md:w-96 z-50 flex items-center justify-between gap-3 p-4 rounded-xl bg-zinc-900 border ${borderColors[type]} shadow-2xl`}>
        <div className="flex items-center gap-3">
          {icons[type]}
          <p className="text-sm font-medium text-white leading-tight">{message}</p>
        </div>
        <button onClick={onClose} className="text-brand-textMuted hover:text-white transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-24 left-4 right-4 md:left-auto md:right-6 md:w-96 z-50">
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        className={`flex items-center justify-between gap-3 p-4 rounded-xl bg-zinc-900 border ${borderColors[type]} shadow-2xl`}
      >
        <div className="flex items-center gap-3">
          {icons[type]}
          <p className="text-sm font-medium text-white leading-tight">{message}</p>
        </div>
        <button onClick={onClose} className="text-brand-textMuted hover:text-white transition-colors">
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
}
