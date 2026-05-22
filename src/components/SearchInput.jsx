import React from 'react';
import { Search } from 'lucide-react';

export function SearchInput({ placeholder, value, onChange, id, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-brand-textMuted pointer-events-none" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        id={id}
        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-brand-border bg-brand-card text-white text-sm focus:outline-none focus:ring-1 focus:ring-white/60 transition-all placeholder:text-brand-textMuted/70"
      />
    </div>
  );
}
