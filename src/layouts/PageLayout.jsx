import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { usePWA } from '../hooks/usePWA';
import { useLowData } from '../hooks/useLowData';
import { LowDataToggle } from '../components/LowDataToggle';
import { Home, Package, BookOpen, MapPin, Download, AlertCircle, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export function PageLayout({ children }) {
  const { isOffline, isInstallable, installApp } = usePWA();
  const { lowDataMode } = useLowData();
  const location = useLocation();

  const navItems = [
    { to: '/', label: 'The Hub', icon: Home },
    { to: '/distribute', label: 'Request', icon: Package },
    { to: '/learn', label: 'Learn', icon: BookOpen },
    { to: '/clinics', label: 'Clinics', icon: MapPin },
  ];

  const handleWhatsAppClick = () => {
    const phone = '263770000000'; // Placeholder Zimbabwean support line
    const text = encodeURIComponent("Hi Pulse, I'd like to ask a confidential question.");
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col pb-20 md:pb-0">
      {/* Offline Alert Banner */}
      {isOffline && (
        <div className="bg-brand-red/90 text-white text-xs font-semibold px-4 py-2 flex items-center justify-center gap-2 text-center sticky top-0 z-50 animate-fade-in">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>You are currently offline. Using cached data. Requests will sync when you reconnect.</span>
        </div>
      )}

      {/* Top Navbar - Desktop & Mobile Header */}
      <header className="sticky top-0 z-40 w-full border-b border-brand-border glass-panel">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-brand-border bg-black p-1 flex items-center justify-center transition-all duration-300 group-hover:border-white">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-full h-full text-white">
                <path d="M 120 256 H 180 L 205 150 L 240 370 L 275 220 L 295 285 L 315 256 H 392" fill="none" stroke="currentColor" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="font-sans font-bold text-lg tracking-[0.15em] text-white">PULSE</span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.to;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                      isActive ? 'text-white' : 'text-brand-textMuted hover:text-white'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {isActive && !lowDataMode && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute bottom-0 left-4 right-4 h-[2px] bg-white text-glow"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop Right Hand Utility Panel */}
          <div className="flex items-center gap-3">
            <LowDataToggle />
            
            {isInstallable && (
              <button
                onClick={installApp}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 bg-transparent text-white text-xs font-semibold hover:bg-white hover:text-black hover:border-white transition-all duration-300"
                id="install-pwa-btn"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Install</span>
              </button>
            )}

            <button
              onClick={handleWhatsAppClick}
              className="hidden md:flex items-center gap-2 bg-white text-black hover:bg-zinc-200 transition-all duration-300 font-semibold text-xs px-4 py-2 rounded-full border border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-black" />
              <span>AI Support</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col">
        {children}
      </main>

      {/* Mobile Floating Action Button (WhatsApp deep link) */}
      <button
        onClick={handleWhatsAppClick}
        className="md:hidden fixed bottom-24 right-4 z-40 bg-white text-black p-4 rounded-full shadow-[0_4px_20px_rgba(255,255,255,0.25)] border border-white hover:bg-zinc-200 transition-all duration-300"
        title="WhatsApp Support"
        id="mobile-whatsapp-fab"
      >
        <MessageSquare className="w-6 h-6 fill-black" />
      </button>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-brand-border glass-panel px-4 py-2 flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.to;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-16 h-full text-center gap-1 transition-colors duration-200 relative ${
                  isActive ? 'text-white' : 'text-brand-textMuted'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
              {isActive && (
                <span className="absolute bottom-0 w-1.5 h-1.5 rounded-full bg-white text-glow shadow-[0_0_8px_white]" />
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
