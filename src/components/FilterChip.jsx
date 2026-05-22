import React from 'react';

export function FilterChip({ label, isActive, onClick, id }) {
  return (
    <button
      onClick={onClick}
      id={id}
      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 shrink-0 ${
        isActive
          ? 'bg-white text-black border-white shadow-[0_0_10px_rgba(255,255,255,0.1)]'
          : 'bg-brand-card text-brand-textMuted border-brand-border hover:text-white hover:border-brand-borderMuted'
      }`}
    >
      {label}
    </button>
  );
}
