import React, { useState, useEffect } from 'react';
import { clinicsData } from '../data/clinicsData';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Search, MapPin, Phone, Bookmark, BookmarkCheck, Navigation, Compass, AlertCircle } from 'lucide-react';

export function ServiceDirectory() {
  const [activeZone, setActiveZone] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState(() => {
    const saved = localStorage.getItem('pulse-saved-clinics');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedClinic, setSelectedClinic] = useState(null);

  useEffect(() => {
    localStorage.setItem('pulse-saved-clinics', JSON.stringify(savedIds));
  }, [savedIds]);

  const zones = [
    { id: 'all', label: 'All Regions' },
    { id: 'Harare Universities', label: 'Harare Zones' },
    { id: 'Gweru Universities', label: 'Gweru Zones' },
    { id: 'Bulawayo Universities', label: 'Bulawayo Zones' },
    { id: 'Mutare Universities', label: 'Mutare Zones' }
  ];

  const handleToggleSave = (id, e) => {
    e.stopPropagation();
    if (savedIds.includes(id)) {
      setSavedIds(savedIds.filter(savedId => savedId !== id));
    } else {
      setSavedIds([...savedIds, id]);
    }
  };

  const handleDirections = (clinic, e) => {
    e.stopPropagation();
    // Simulate directions open
    alert(`Opening Directions to: ${clinic.name}\nLocation: ${clinic.location}`);
  };

  const handleCall = (phone, e) => {
    e.stopPropagation();
    window.open(`tel:${phone}`);
  };

  const filteredClinics = clinicsData.filter(clinic => {
    const matchesZone = activeZone === 'all' || clinic.zone === activeZone;
    const matchesSearch = clinic.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          clinic.services.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          clinic.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesZone && matchesSearch;
  });

  return (
    <div className="space-y-8 py-6">
      {/* Top Header */}
      <section className="space-y-3">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Clinics Finder.</h1>
        <p className="text-sm sm:text-base text-brand-grayText font-light max-w-xl">
          Locate non-judgmental, student-friendly clinics near your campus. Tap to call, save, or get transit routes.
        </p>
      </section>

      {/* Main Grid Layout: Maps & Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Filter and Cards (Scrollable) */}
        <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-brand-textMuted" />
            <input
              type="text"
              placeholder="Search by services (e.g. testing, pills) or clinic name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-brand-border bg-brand-card text-white text-sm focus:outline-none focus:ring-1 focus:ring-white transition-all"
              id="clinic-search-input"
            />
          </div>

          {/* Sticky/Scrollable Zone filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {zones.map(zone => (
              <button
                key={zone.id}
                onClick={() => setActiveZone(zone.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all shrink-0 ${
                  activeZone === zone.id
                    ? 'bg-white text-black border-white'
                    : 'bg-brand-card text-brand-textMuted border-brand-border hover:text-white hover:border-brand-borderMuted'
                }`}
                id={`zone-chip-${zone.id}`}
              >
                {zone.label}
              </button>
            ))}
          </div>

          {/* Cards List */}
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
            {filteredClinics.length > 0 ? (
              filteredClinics.map((clinic) => {
                const isSaved = savedIds.includes(clinic.id);
                const isSelected = selectedClinic?.id === clinic.id;
                return (
                  <div
                    key={clinic.id}
                    onClick={() => setSelectedClinic(clinic)}
                    className={`p-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'bg-brand-cardHover border-white shadow-[0_0_15px_rgba(255,255,255,0.1)]'
                        : 'bg-brand-card border-brand-border hover:border-brand-borderMuted'
                    }`}
                    id={`clinic-card-${clinic.id}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <h4 className="font-bold text-base text-white tracking-tight leading-snug">{clinic.name}</h4>
                        
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-brand-textMuted font-medium">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            <span>{clinic.distance}</span>
                          </span>
                          <span>•</span>
                          <span className={`font-semibold ${clinic.isOpen ? 'text-brand-green' : 'text-brand-red'}`}>
                            {clinic.isOpen ? 'Open Now' : 'Closed'}
                          </span>
                        </div>
                      </div>

                      {/* Save Button */}
                      <button
                        onClick={(e) => handleToggleSave(clinic.id, e)}
                        className={`p-2 rounded-lg border transition-colors ${
                          isSaved 
                            ? 'bg-white text-black border-white' 
                            : 'border-brand-border text-brand-textMuted hover:text-white hover:bg-white/5'
                        }`}
                        title={isSaved ? "Saved to your list" : "Save clinic"}
                      >
                        {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                    </div>

                    <p className="text-xs text-brand-grayText font-light mt-3 leading-relaxed">
                      {clinic.location}
                    </p>

                    {/* Services Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {clinic.services.map((serv, sIdx) => (
                        <span
                          key={sIdx}
                          className="text-[9px] font-medium tracking-wide uppercase px-2 py-0.5 rounded border border-brand-border bg-black/40 text-brand-grayText"
                        >
                          {serv}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons panel */}
                    <div className="flex items-center gap-2 mt-5 pt-4 border-t border-brand-border/60">
                      <Button
                        onClick={(e) => handleCall(clinic.phone, e)}
                        variant="secondary"
                        size="sm"
                        className="flex-1 gap-1 text-[11px] h-9"
                      >
                        <Phone className="w-3 h-3" />
                        <span>Call Clinic</span>
                      </Button>
                      <Button
                        onClick={(e) => handleDirections(clinic, e)}
                        variant="accent"
                        size="sm"
                        className="flex-1 gap-1 text-[11px] h-9"
                      >
                        <Navigation className="w-3 h-3" />
                        <span>Get Routes</span>
                      </Button>
                    </div>
                  </div>
                );
              })
            ) : (
              <Card hover={false} className="text-center py-12 border-dashed border-zinc-800">
                <Compass className="w-8 h-8 text-brand-textMuted mx-auto mb-3" />
                <h4 className="font-bold text-base text-white">No clinics found</h4>
                <p className="text-xs text-brand-textMuted max-w-xs mx-auto mt-1 leading-normal font-light">
                  We couldn't find support centers in this zone matching "{searchQuery}". Try selecting "All Regions".
                </p>
              </Card>
            )}
          </div>
        </div>

        {/* Right Side: Interactive Mock Map Panel */}
        <div className="lg:col-span-5 order-1 lg:order-2 space-y-4 sticky top-24">
          <h3 className="text-xs font-bold text-white tracking-widest uppercase">Campus Hotspots Map</h3>
          
          <Card hover={false} className="relative p-0 aspect-square overflow-hidden border-brand-border bg-zinc-950 flex flex-col justify-between h-96">
            {/* SVG Grid representation of Zimbabwe clinic regions */}
            <div className="absolute inset-0 p-4">
              <svg viewBox="0 0 400 400" className="w-full h-full text-brand-borderMuted">
                {/* Grid Lines */}
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.4" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />

                {/* Simulated University Hub Coordinates */}
                {/* UZ / Harare */}
                <circle cx="280" cy="120" r="16" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="280" cy="120" r="6" fill="#ffffff" />
                <text x="280" y="100" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" letterSpacing="1">HARARE (UZ/CUT)</text>

                {/* MSU / Gweru */}
                <circle cx="160" cy="220" r="16" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="160" cy="220" r="6" fill="#ffffff" />
                <text x="160" y="200" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" letterSpacing="1">GWERU (MSU)</text>

                {/* NUST / Bulawayo */}
                <circle cx="80" cy="300" r="16" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="80" cy="300" r="6" fill="#ffffff" />
                <text x="80" y="280" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" letterSpacing="1">BYO (NUST)</text>

                {/* AU / Mutare */}
                <circle cx="340" cy="260" r="16" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="340" cy="260" r="6" fill="#ffffff" />
                <text x="340" y="240" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" letterSpacing="1">MUTARE (AU)</text>

                {/* Pulsing selection ring */}
                {selectedClinic && (
                  <>
                    <circle
                      cx={
                        selectedClinic.zone.includes('Harare') ? 280 :
                        selectedClinic.zone.includes('Gweru') ? 160 :
                        selectedClinic.zone.includes('Bulawayo') ? 80 : 340
                      }
                      cy={
                        selectedClinic.zone.includes('Harare') ? 120 :
                        selectedClinic.zone.includes('Gweru') ? 220 :
                        selectedClinic.zone.includes('Bulawayo') ? 300 : 260
                      }
                      r="24"
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="2"
                      className="animate-ping"
                      style={{ transformOrigin: 'center' }}
                    />
                    <circle
                      cx={
                        selectedClinic.zone.includes('Harare') ? 280 :
                        selectedClinic.zone.includes('Gweru') ? 160 :
                        selectedClinic.zone.includes('Bulawayo') ? 80 : 340
                      }
                      cy={
                        selectedClinic.zone.includes('Harare') ? 120 :
                        selectedClinic.zone.includes('Gweru') ? 220 :
                        selectedClinic.zone.includes('Bulawayo') ? 300 : 260
                      }
                      r="8"
                      fill="#10B981"
                    />
                  </>
                )}
              </svg>
            </div>

            {/* Bottom display overlay */}
            <div className="relative z-10 w-full bg-black/80 border-t border-brand-border p-4 backdrop-blur-sm mt-auto">
              {selectedClinic ? (
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-brand-green uppercase tracking-wide">Selected Location</span>
                  <h5 className="text-xs font-bold text-white tracking-tight">{selectedClinic.name}</h5>
                  <p className="text-[10px] text-brand-textMuted">{selectedClinic.distance} • {selectedClinic.openHours}</p>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-brand-textMuted text-xs font-light py-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Tap a clinic card to pinpoint its campus zone coordinate.</span>
                </div>
              )}
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
