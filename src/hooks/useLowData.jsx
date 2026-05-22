import React, { createContext, useContext, useState, useEffect } from 'react';

const LowDataContext = createContext();

export function LowDataProvider({ children }) {
  const [lowDataMode, setLowDataMode] = useState(() => {
    const saved = localStorage.getItem('pulse-low-data');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('pulse-low-data', JSON.stringify(lowDataMode));
    if (lowDataMode) {
      document.documentElement.classList.add('low-data');
    } else {
      document.documentElement.classList.remove('low-data');
    }
  }, [lowDataMode]);

  return (
    <LowDataContext.Provider value={{ lowDataMode, setLowDataMode }}>
      {children}
    </LowDataContext.Provider>
  );
}

export function useLowData() {
  const context = useContext(LowDataContext);
  if (!context) {
    throw new Error('useLowData must be used within a LowDataProvider');
  }
  return context;
}
