import React from 'react';
import { useLowData } from '../hooks/useLowData';
import { Wifi, WifiOff } from 'lucide-react';

export function LowDataToggle() {
  const { lowDataMode, setLowDataMode } = useLowData();

  return (
    <button
      onClick={() => setLowDataMode(!lowDataMode)}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 text-xs font-medium ${
        lowDataMode
          ? 'bg-white text-black border-white text-glow'
          : 'bg-brand-card text-brand-textMuted border-brand-border hover:text-white hover:border-brand-borderMuted'
      }`}
      title={lowDataMode ? "Low Data Mode Active (Animations Disabled)" : "Standard Mode Active"}
      id="low-data-toggle"
    >
      {lowDataMode ? (
        <>
          <WifiOff className="w-3.5 h-3.5 animate-pulse" />
          <span>Low Data Active</span>
        </>
      ) : (
        <>
          <Wifi className="w-3.5 h-3.5" />
          <span>Save Data</span>
        </>
      )}
    </button>
  );
}
