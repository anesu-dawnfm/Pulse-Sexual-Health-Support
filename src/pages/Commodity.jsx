import React, { useState } from 'react';
import { useLowData } from '../hooks/useLowData';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Toast } from '../components/Toast';
import { commoditiesData, campuses } from '../data/commoditiesData';
import { ShieldCheck, MapPin, Package, Send, Key, Lock, CheckCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Commodity() {
  const { lowDataMode } = useLowData();
  const [passcode, setPasscode] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [passError, setPassError] = useState(false);
  
  // Selection States
  const [selectedCampus, setSelectedCampus] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [deliveryMethod, setDeliveryMethod] = useState(''); // 'locker', 'residence', 'meetup'
  
  // Step-by-Step Flow inside Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [flowStep, setFlowStep] = useState(1); // 1: Delivery Method, 2: Details, 3: Success
  
  // Delivery Form details
  const [phoneNumber, setPhoneNumber] = useState('');
  const [deliveryDetail, setDeliveryDetail] = useState(''); // Room # / Locker Location / Meetup Spot
  
  // Toast notifications
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleUnlock = (e) => {
    e.preventDefault();
    if (passcode === '1234') {
      setIsUnlocked(true);
      setPassError(false);
    } else {
      setPassError(true);
      setPasscode('');
    }
  };

  const handleItemSelect = (item) => {
    if (!selectedCampus) {
      setToastMessage('Please select your university campus first.');
      setToastOpen(true);
      return;
    }
    setSelectedItem(item);
    setModalOpen(true);
    setFlowStep(1);
  };

  const handleDeliverySelection = (method) => {
    setDeliveryMethod(method);
    setFlowStep(2);
  };

  const handleSubmitRequest = (e) => {
    e.preventDefault();
    if (!phoneNumber) {
      alert('Please provide a phone number for the pickup notification code.');
      return;
    }
    
    // Process order simulation
    setFlowStep(3);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setFlowStep(1);
    setDeliveryMethod('');
    setPhoneNumber('');
    setDeliveryDetail('');
  };

  // Locked Screen
  if (!isUnlocked) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-12 px-4 max-w-md mx-auto space-y-8">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-full border border-brand-border bg-brand-card flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white leading-tight">Discreet Gateway</h2>
          <p className="text-sm text-brand-grayText font-light leading-relaxed">
            To ensure complete privacy and security, enter your student gateway code.
          </p>
        </div>

        <Card hover={false} className="w-full border-brand-border bg-zinc-950 p-6 space-y-6">
          <form onSubmit={handleUnlock} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-brand-textMuted uppercase tracking-wider block">Passcode</label>
              <input
                type="password"
                placeholder="••••"
                maxLength={4}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value.replace(/\D/g, ''))}
                className="w-full text-center tracking-[1em] font-mono text-xl py-3 rounded-xl border border-brand-border bg-brand-card text-white focus:outline-none focus:ring-1 focus:ring-white transition-all"
                autoFocus
              />
              {passError && (
                <span className="text-[11px] text-brand-red font-medium block text-center mt-1">Incorrect Passcode. Hint: Use 1234</span>
              )}
            </div>

            <Button type="submit" variant="primary" className="w-full gap-2">
              <Key className="w-4 h-4" />
              <span>Verify Gateway</span>
            </Button>
          </form>
        </Card>

        <p className="text-xs text-brand-textMuted text-center font-light leading-relaxed">
          Your access is fully encrypted. No personal information is requested or stored to view this portal.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10 py-6">
      {/* Toast Notification */}
      <Toast
        isOpen={toastOpen}
        onClose={() => setToastOpen(false)}
        message={toastMessage}
        type="error"
      />

      {/* Main Dashboard header */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-brand-green bg-brand-green/10 border border-brand-green/20 px-3 py-1 rounded-full w-max text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Secure P2P Distribution Portal</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Order Discreetly.</h1>
        <p className="text-sm sm:text-base text-brand-grayText font-light max-w-xl">
          Request condoms, test kits, or contraceptive pills for anonymous, instant campus collection. Packaged in plain, sealed bags.
        </p>
      </section>

      {/* Step 1: Campus Selection */}
      <section className="space-y-4">
        <h3 className="text-xs font-bold text-white tracking-widest uppercase">1. Select Campus</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {campuses.map((camp) => {
            const isSelected = selectedCampus?.id === camp.id;
            return (
              <button
                key={camp.id}
                onClick={() => setSelectedCampus(camp)}
                className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                  isSelected
                    ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.15)]'
                    : 'bg-brand-card border-brand-border text-white hover:border-brand-borderMuted hover:bg-brand-cardHover'
                }`}
              >
                <h4 className="font-bold text-sm tracking-tight">{camp.name.split(' (')[0]}</h4>
                <span className={`text-[10px] ${isSelected ? 'text-zinc-600' : 'text-brand-textMuted'} font-medium`}>{camp.location}, ZW</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Step 2: Commodity Selection */}
      <section className="space-y-4">
        <h3 className="text-xs font-bold text-white tracking-widest uppercase">2. Select Commodities</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {commoditiesData.map((item) => {
            const isDigital = item.status === 'digital';
            return (
              <Card key={item.id} hover={true} className="flex flex-col justify-between gap-5 bg-brand-card border-brand-border">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl" role="img" aria-label={item.name}>{item.emoji}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded tracking-wide uppercase ${
                      item.status === 'available' ? 'bg-brand-green/10 text-brand-green' :
                      item.status === 'limited' ? 'bg-brand-yellow/10 text-brand-yellow' :
                      'bg-zinc-800 text-brand-textMuted'
                    }`}>
                      {item.availability}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-lg text-white tracking-tight">{item.name}</h4>
                    <span className="text-[10px] text-brand-textMuted font-medium block">Pack size: {item.packSize}</span>
                  </div>
                  <p className="text-xs text-brand-grayText font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="border-t border-brand-border/60 pt-4 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-brand-textMuted italic max-w-[60%] leading-snug">
                    {item.discreetTip}
                  </span>
                  <Button
                    onClick={() => handleItemSelect(item)}
                    variant={isDigital ? "accent" : "primary"}
                    size="sm"
                    className="shrink-0"
                    id={`request-btn-${item.id}`}
                  >
                    <span>Request</span>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Step 3: Request Modal Drawer (Multi-step forms) */}
      <Modal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        title={selectedItem ? `Request ${selectedItem.name}` : 'Request Item'}
        className="max-w-md"
      >
        {/* Progress header indicator */}
        <div className="flex items-center gap-1 mb-6">
          <span className={`h-1 flex-1 rounded-full ${flowStep >= 1 ? 'bg-white' : 'bg-brand-border'}`} />
          <span className={`h-1 flex-1 rounded-full ${flowStep >= 2 ? 'bg-white' : 'bg-brand-border'}`} />
          <span className={`h-1 flex-1 rounded-full ${flowStep >= 3 ? 'bg-white' : 'bg-brand-border'}`} />
        </div>

        {/* Step 3.1: Choose Delivery Method */}
        {flowStep === 1 && (
          <div className="space-y-4">
            <h4 className="font-semibold text-sm text-brand-textMuted uppercase tracking-wider mb-2">Select Delivery Method</h4>
            <div className="space-y-3">
              <button
                onClick={() => handleDeliverySelection('locker')}
                className="w-full flex items-center gap-4 p-4 rounded-xl border border-brand-border hover:border-brand-borderMuted bg-brand-card text-left transition-all"
              >
                <div className="p-2.5 rounded-lg bg-white/5 text-white">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-white">Anonymous Locker Pickup</h5>
                  <p className="text-[11px] text-brand-textMuted font-light leading-relaxed">Collect from student center locker boxes using SMS pin code.</p>
                </div>
              </button>

              <button
                onClick={() => handleDeliverySelection('residence')}
                className="w-full flex items-center gap-4 p-4 rounded-xl border border-brand-border hover:border-brand-borderMuted bg-brand-card text-left transition-all"
              >
                <div className="p-2.5 rounded-lg bg-white/5 text-white">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-white">Campus Hostel Drop-off</h5>
                  <p className="text-[11px] text-brand-textMuted font-light leading-relaxed">Handed directly to you in unbranded bags at campus residence gates.</p>
                </div>
              </button>

              <button
                onClick={() => handleDeliverySelection('meetup')}
                className="w-full flex items-center gap-4 p-4 rounded-xl border border-brand-border hover:border-brand-borderMuted bg-brand-card text-left transition-all"
              >
                <div className="p-2.5 rounded-lg bg-white/5 text-white">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-white">Peer Meetup Point</h5>
                  <p className="text-[11px] text-brand-textMuted font-light leading-relaxed">Meet a trained peer helper at a public landmark for quick exchange.</p>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Step 3.2: Enter details & phone number */}
        {flowStep === 2 && (
          <form onSubmit={handleSubmitRequest} className="space-y-4">
            <h4 className="font-semibold text-sm text-brand-textMuted uppercase tracking-wider mb-2">Provide Collection Details</h4>
            
            <div className="space-y-2">
              <label className="text-xs text-brand-textMuted font-medium block">Zimbabwe Phone Number (SMS updates)</label>
              <input
                type="tel"
                placeholder="e.g. 0771234567"
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/[^\d+]/g, ''))}
                className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-card text-white focus:outline-none focus:ring-1 focus:ring-white transition-all text-sm"
              />
            </div>

            {deliveryMethod === 'locker' && (
              <div className="space-y-2">
                <label className="text-xs text-brand-textMuted font-medium block">Locker Collection Point</label>
                <select
                  required
                  value={deliveryDetail}
                  onChange={(e) => setDeliveryDetail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-card text-white focus:outline-none text-sm"
                >
                  <option value="">Select Locker Station...</option>
                  <option value="station-a">Student Center Locker Hub (Building A)</option>
                  <option value="station-b">Main Library Basement Lockers</option>
                  <option value="station-c">Hostel Commons Locker Box</option>
                </select>
              </div>
            )}

            {deliveryMethod === 'residence' && (
              <div className="space-y-2">
                <label className="text-xs text-brand-textMuted font-medium block">Hostel Name & Room Number</label>
                <input
                  type="text"
                  placeholder="e.g. Swinton Hall, Room 45B"
                  required
                  value={deliveryDetail}
                  onChange={(e) => setDeliveryDetail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-card text-white focus:outline-none focus:ring-1 focus:ring-white transition-all text-sm"
                />
              </div>
            )}

            {deliveryMethod === 'meetup' && (
              <div className="space-y-2">
                <label className="text-xs text-brand-textMuted font-medium block">Preferred Landmark & Time</label>
                <input
                  type="text"
                  placeholder="e.g. Clock Tower, tomorrow 2PM"
                  required
                  value={deliveryDetail}
                  onChange={(e) => setDeliveryDetail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-card text-white focus:outline-none focus:ring-1 focus:ring-white transition-all text-sm"
                />
              </div>
            )}

            <div className="flex items-center gap-3 pt-4">
              <Button type="button" variant="secondary" className="flex-1" onClick={() => setFlowStep(1)}>
                Back
              </Button>
              <Button type="submit" variant="primary" className="flex-1 gap-2" id="submit-order-form">
                <CheckCircle className="w-4 h-4" />
                <span>Submit Request</span>
              </Button>
            </div>
          </form>
        )}

        {/* Step 3.3: Success */}
        {flowStep === 3 && (
          <div className="text-center py-6 space-y-6">
            <div className="w-16 h-16 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mx-auto border border-brand-green/20">
              <CheckCircle className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <h4 className="font-extrabold text-xl text-white tracking-tight">Request Submitted!</h4>
              <p className="text-xs text-brand-grayText font-light max-w-xs mx-auto leading-relaxed">
                Your order is being prepared by our peer managers. We have sent a confirmation details text message to your phone.
              </p>
            </div>

            <Card hover={false} className="text-left bg-black border-brand-border p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-brand-textMuted">Campus:</span>
                <span className="font-semibold text-white">{selectedCampus?.name.split(' (')[0]}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-textMuted">Item:</span>
                <span className="font-semibold text-white">{selectedItem?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-textMuted">Delivery:</span>
                <span className="font-semibold text-white capitalize">{deliveryMethod === 'locker' ? 'Locker Pickup' : deliveryMethod === 'residence' ? 'Hostel Drop-off' : 'Peer Meetup'}</span>
              </div>
              <div className="flex justify-between border-t border-brand-border/60 pt-2 mt-2">
                <span className="text-brand-textMuted font-bold uppercase tracking-wider">Locker PIN Code:</span>
                <span className="font-extrabold text-white text-sm font-mono tracking-wider">PLS-904</span>
              </div>
            </Card>

            <Button variant="primary" className="w-full" onClick={handleCloseModal}>
              Close & Go Back
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
