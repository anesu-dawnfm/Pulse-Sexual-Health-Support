import React, { useState } from 'react';
import { srhData } from '../data/srhData';
import { Accordion } from '../components/Accordion';
import { Card } from '../components/Card';
import { Search, HelpCircle, AlertCircle, Info as InfoIcon } from 'lucide-react';

export function Info() {
  const [activeTab, setActiveTab] = useState('hiv'); // 'hiv' or 'pregnancy'
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all'); // filters for category

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setActiveFilter('all');
    setSearchQuery('');
  };

  // Get active items list
  const rawItems = srhData[activeTab] || [];

  // Categorize for chips filters
  const getCategory = (item) => {
    const nameLower = item.name.toLowerCase();
    const summaryLower = item.summary.toLowerCase();
    
    if (activeTab === 'hiv') {
      if (nameLower.includes('injectable') || nameLower.includes('cab-la') || nameLower.includes('lenacapavir')) return 'injectable';
      if (nameLower.includes('pill') || nameLower.includes('prep') || nameLower.includes('pep')) return 'pill';
      return 'other';
    } else {
      if (nameLower.includes('pill') || nameLower.includes('injectable') || nameLower.includes('ring') || nameLower.includes('patch')) return 'hormonal';
      if (nameLower.includes('condom')) return 'barrier';
      return 'natural-long';
    }
  };

  // Get filter chips
  const filterChips = activeTab === 'hiv' 
    ? [
        { id: 'all', label: 'All Methods' },
        { id: 'pill', label: 'Daily Pills' },
        { id: 'injectable', label: 'Long-Acting Injections' },
        { id: 'other', label: 'Devices & Surgical' }
      ]
    : [
        { id: 'all', label: 'All Options' },
        { id: 'hormonal', label: 'Hormonal Methods' },
        { id: 'barrier', label: 'Barrier Protection' },
        { id: 'natural-long', label: 'Natural & Long-Term' }
      ];

  // Filtering and search logic
  const filteredItems = rawItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.howItWorks.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = activeFilter === 'all' || getCategory(item) === activeFilter;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8 py-6">
      {/* Top Header */}
      <section className="space-y-3">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Learn SRH.</h1>
        <p className="text-sm sm:text-base text-brand-grayText font-light max-w-xl">
          Get direct, youth-friendly facts on preventing HIV and pregnancy. Zero judgment, zero confusing medical jargon.
        </p>
      </section>

      {/* Modern Large Tab Switcher */}
      <div className="flex p-1 rounded-2xl bg-brand-card border border-brand-border max-w-md mx-auto">
        <button
          onClick={() => handleTabChange('hiv')}
          className={`flex-1 py-3 text-sm font-semibold rounded-xl transition-all duration-300 ${
            activeTab === 'hiv'
              ? 'bg-white text-black font-bold shadow-[0_4px_12px_rgba(255,255,255,0.1)]'
              : 'text-brand-textMuted hover:text-white'
          }`}
          id="hiv-tab-btn"
        >
          HIV Prevention
        </button>
        <button
          onClick={() => handleTabChange('pregnancy')}
          className={`flex-1 py-3 text-sm font-semibold rounded-xl transition-all duration-300 ${
            activeTab === 'pregnancy'
              ? 'bg-white text-black font-bold shadow-[0_4px_12px_rgba(255,255,255,0.1)]'
              : 'text-brand-textMuted hover:text-white'
          }`}
          id="pregnancy-tab-btn"
        >
          Pregnancy Prevention
        </button>
      </div>

      {/* Search and Filters panel */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-brand-textMuted" />
          <input
            type="text"
            placeholder={activeTab === 'hiv' ? "Search PrEP, PEP, CAB-LA..." : "Search pills, patches, condoms..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-brand-border bg-brand-card text-white text-sm focus:outline-none focus:ring-1 focus:ring-white transition-all"
            id="srh-search-input"
          />
        </div>

        {/* Filter Chips list */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {filterChips.map(chip => (
            <button
              key={chip.id}
              onClick={() => setActiveFilter(chip.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all shrink-0 ${
                activeFilter === chip.id
                  ? 'bg-white text-black border-white'
                  : 'bg-brand-card text-brand-textMuted border-brand-border hover:text-white hover:border-brand-borderMuted'
              }`}
              id={`filter-chip-${chip.id}`}
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* Accordions / Cards List */}
      <div className="space-y-4">
        {filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <Accordion
              key={item.id}
              title={item.name}
              emoji={item.emoji}
              effectiveness={item.effectiveness}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
                <div className="space-y-4">
                  <div>
                    <h5 className="font-bold text-white mb-1 uppercase tracking-wider text-[10px]">What is it?</h5>
                    <p className="text-zinc-300 font-light leading-relaxed">{item.summary}</p>
                  </div>
                  <div>
                    <h5 className="font-bold text-white mb-1 uppercase tracking-wider text-[10px]">How it works</h5>
                    <p className="text-zinc-300 font-light leading-relaxed">{item.howItWorks}</p>
                  </div>
                  <div>
                    <h5 className="font-bold text-white mb-1 uppercase tracking-wider text-[10px]">Side Effects</h5>
                    <p className="text-zinc-300 font-light leading-relaxed">{item.sideEffects}</p>
                  </div>
                </div>

                <div className="space-y-4 border-t md:border-t-0 md:border-l border-brand-border/60 pt-4 md:pt-0 md:pl-6">
                  <div>
                    <h5 className="font-bold text-white mb-1 uppercase tracking-wider text-[10px]">Cost for Students</h5>
                    <span className="inline-block text-brand-green font-bold bg-brand-green/10 border border-brand-green/20 px-2 py-1 rounded mt-1">
                      {item.cost}
                    </span>
                  </div>
                  <div>
                    <h5 className="font-bold text-white mb-1 uppercase tracking-wider text-[10px]">Campus Availability</h5>
                    <p className="text-zinc-300 font-light leading-relaxed">{item.availability}</p>
                  </div>
                  
                  {/* Alert check */}
                  {activeTab === 'hiv' && item.id === 'prep' && (
                    <div className="flex gap-2.5 p-3 rounded-xl border border-brand-yellow/20 bg-brand-yellow/5 text-zinc-300 text-xs font-light leading-normal">
                      <AlertCircle className="w-4 h-4 text-brand-yellow shrink-0 mt-0.5" />
                      <span>Note: PrEP only blocks HIV. It does <strong>not</strong> prevent pregnancy or other STIs like syphilis. Wear condoms for total protection.</span>
                    </div>
                  )}

                  {activeTab === 'pregnancy' && item.id === 'condoms' && (
                    <div className="flex gap-2.5 p-3 rounded-xl border border-brand-green/20 bg-brand-green/5 text-zinc-300 text-xs font-light leading-normal">
                      <InfoIcon className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                      <span>Dual Protection: Condoms are the only contraceptive method that also fully shields you from HIV and STIs.</span>
                    </div>
                  )}
                </div>
              </div>
            </Accordion>
          ))
        ) : (
          <Card hover={false} className="text-center py-12 border-dashed border-zinc-800">
            <HelpCircle className="w-8 h-8 text-brand-textMuted mx-auto mb-3" />
            <h4 className="font-bold text-base text-white">No prevention methods found</h4>
            <p className="text-xs text-brand-textMuted max-w-xs mx-auto mt-1 leading-normal font-light">
              We couldn't find matches for "{searchQuery}". Try searching simple terms like "pill", "ring", or "injection".
            </p>
          </Card>
        )}
      </div>

      {/* Fact Check Banner / Cards Slider */}
      <Card hover={false} className="bg-zinc-950 border-brand-border p-6 flex flex-col md:flex-row items-center gap-6 justify-between">
        <div className="space-y-1 text-center md:text-left">
          <h4 className="font-extrabold text-lg text-white">Quick Question? Ask secretly.</h4>
          <p className="text-xs text-brand-grayText font-light max-w-md leading-relaxed">
            Unsure about emergency timelines or side effects? Launch our instant WhatsApp interface for automated, confidential Q&A.
          </p>
        </div>
        <button
          onClick={() => {
            const phone = '263770000000';
            const text = encodeURIComponent("Hi Pulse, I'd like to ask a confidential question.");
            window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
          }}
          className="px-5 py-2.5 rounded-xl bg-white text-black font-semibold text-xs border border-white hover:bg-zinc-200 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] transition-all"
        >
          Open Private Chat
        </button>
      </Card>
    </div>
  );
}
