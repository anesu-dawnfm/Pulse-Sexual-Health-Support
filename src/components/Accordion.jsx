import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useLowData } from '../hooks/useLowData';

export function Accordion({ title, emoji, effectiveness, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const { lowDataMode } = useLowData();

  return (
    <div className="border border-brand-border rounded-xl bg-brand-card overflow-hidden transition-all duration-300 hover:border-brand-borderMuted">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl" role="img" aria-label="icon">{emoji}</span>
          <div>
            <h4 className="font-semibold text-white tracking-tight">{title}</h4>
            {effectiveness && (
              <span className="inline-block mt-1 text-[10px] text-brand-green font-semibold bg-brand-green/10 px-2 py-0.5 rounded tracking-wide uppercase">
                {effectiveness} Effective
              </span>
            )}
          </div>
        </div>
        <ChevronDown 
          className={`w-4 h-4 text-brand-textMuted transition-transform duration-300 ${isOpen ? 'transform rotate-180 text-white' : ''}`}
        />
      </button>
      
      {lowDataMode ? (
        isOpen && (
          <div className="p-5 border-t border-brand-border bg-black/40 text-sm leading-relaxed text-brand-grayText">
            {children}
          </div>
        )
      ) : (
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="p-5 border-t border-brand-border bg-black/40 text-sm leading-relaxed text-brand-grayText">
                {children}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
