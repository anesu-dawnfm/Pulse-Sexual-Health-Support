import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLowData } from '../hooks/useLowData';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { campusVoices } from '../data/srhData';
import { MessageSquare, ArrowRight, ShieldCheck, Heart, ShieldAlert, Users, Award, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export function Hub() {
  const navigate = useNavigate();
  const { lowDataMode } = useLowData();

  const stats = [
    { value: '100%', label: 'Private & Discreet' },
    { value: '15 Min', label: 'Locker Pickups' },
    { value: 'Zero', label: 'Clinical Jargon' },
    { value: '5+', label: 'Campuses Active' }
  ];

  const features = [
    {
      icon: ShieldCheck,
      title: 'Discreet Distribution',
      desc: 'Order self-test kits, condoms, and pills. Collect anonymously from secure campus lockers or select peer residence drop-offs.'
    },
    {
      icon: Heart,
      title: 'Youth-Centric Education',
      desc: 'No heavy terms. Just straightforward facts about HIV and pregnancy prevention, effectiveness metrics, and side effects.'
    },
    {
      icon: MapPin,
      title: 'Youth-Friendly Directory',
      desc: 'Locate nearby campus clinics and supportive external centers with saved directions, phone contacts, and operating hours.'
    }
  ];

  const handleWhatsAppChat = () => {
    const phone = '263770000000';
    const text = encodeURIComponent("Hi Pulse, I'd like to ask a confidential question.");
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
  };

  const motionDivProps = lowDataMode ? {} : {
    initial: "hidden",
    animate: "visible",
    variants: containerVariants
  };

  const motionHeroProps = lowDataMode ? {} : {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  const HeroComponent = lowDataMode ? 'div' : motion.div;

  return (
    <div className="space-y-20 py-6">
      {/* Hero Section */}
      <HeroComponent {...motionHeroProps} className="relative rounded-3xl overflow-hidden border border-brand-border bg-gradient-to-b from-[#0C0C0D] to-[#050505] py-20 px-6 sm:px-12 text-center flex flex-col items-center">
        {/* Animated background mesh (disabled in lowDataMode) */}
        {!lowDataMode && (
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full filter blur-[100px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-zinc-700 rounded-full filter blur-[120px] animate-pulse" />
          </div>
        )}

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] sm:text-xs font-semibold tracking-wider text-brand-textMuted uppercase">
            ⚡ Mascots mHealth Hackathon Selection
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1] text-glow">
            Your health.<br />Your future.<br />
            <span className="text-zinc-400">Your choice.</span>
          </h1>
          
          <p className="text-base sm:text-lg text-brand-grayText max-w-xl mx-auto font-light leading-relaxed">
            Private, student-friendly Sexual and Reproductive Health support built for Zimbabwean college campuses.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              onClick={handleWhatsAppChat}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto gap-2"
              id="whatsapp-chat-cta"
            >
              <MessageSquare className="w-5 h-5 fill-black" />
              <span>Chat with our AI Assistant</span>
            </Button>
            
            <Button
              onClick={() => navigate('/learn')}
              variant="accent"
              size="lg"
              className="w-full sm:w-auto gap-1 text-zinc-300 hover:text-white"
              id="explore-srh-cta"
            >
              <span>Explore SRH Info</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <p className="text-xs text-brand-textMuted font-medium pt-2">
            Econet / NetOne low data • 100% Private • Fast AI replies
          </p>
        </div>
      </HeroComponent>

      {/* Stats Counter Grid */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx} hover={false} delay={idx * 0.05} className="text-center py-8">
            <span className="block text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-1 text-glow">
              {stat.value}
            </span>
            <span className="text-xs sm:text-sm text-brand-textMuted font-medium tracking-wide">
              {stat.label}
            </span>
          </Card>
        ))}
      </section>

      {/* Features Showcase */}
      <section className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Built by students, for students.</h2>
          <p className="text-sm sm:text-base text-brand-textMuted font-light">
            We stripped out the hospital aesthetics, judgement, and long queues to deliver wellness support straight to your pocket.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Card key={idx} delay={0.1 + idx * 0.05} className="flex flex-col items-start gap-4">
                <div className="p-3 rounded-xl border border-brand-border bg-black text-white">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-lg text-white">{feat.title}</h3>
                  <p className="text-xs sm:text-sm text-brand-grayText leading-relaxed font-light">
                    {feat.desc}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* How it works details */}
      <section className="border border-brand-border rounded-3xl bg-zinc-950 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <span className="text-xs font-semibold text-brand-textMuted uppercase tracking-wider">Active Campus Ecosystem</span>
          <h2 className="text-3xl font-extrabold tracking-tight">How Anonymous Pickup Works</h2>
          <p className="text-sm sm:text-base text-brand-grayText font-light leading-relaxed">
            Pulse leverages peer-to-peer distribution to bypass clinical judgment. When you place a request, peer managers package it in unbranded academic bags.
          </p>
          
          <ul className="space-y-3 text-xs sm:text-sm text-zinc-300 font-light">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white text-glow" />
              <span>Enter a discrete PIN passcode to unlock requests</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white text-glow" />
              <span>Select anonymous lockers, hostels, or peer meetups</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white text-glow" />
              <span>Collect parcel using code sent via SMS/WhatsApp</span>
            </li>
          </ul>

          <Button
            onClick={() => navigate('/distribute')}
            variant="secondary"
            className="gap-2"
            id="how-it-works-order-cta"
          >
            <span>Request commodities</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="border border-brand-border bg-brand-card p-6 rounded-2xl flex flex-col justify-between h-36">
            <span className="text-xs font-semibold text-brand-textMuted">University of Zimbabwe</span>
            <span className="text-xs text-brand-green font-bold bg-brand-green/10 px-2 py-0.5 rounded w-max">Active Hub</span>
          </div>
          <div className="border border-brand-border bg-brand-card p-6 rounded-2xl flex flex-col justify-between h-36 mt-4">
            <span className="text-xs font-semibold text-brand-textMuted">Midlands State University</span>
            <span className="text-xs text-brand-green font-bold bg-brand-green/10 px-2 py-0.5 rounded w-max">Active Hub</span>
          </div>
          <div className="border border-brand-border bg-brand-card p-6 rounded-2xl flex flex-col justify-between h-36">
            <span className="text-xs font-semibold text-brand-textMuted">NUST Bulawayo</span>
            <span className="text-xs text-brand-green font-bold bg-brand-green/10 px-2 py-0.5 rounded w-max">Active Hub</span>
          </div>
          <div className="border border-brand-border bg-brand-card p-6 rounded-2xl flex flex-col justify-between h-36 mt-4">
            <span className="text-xs font-semibold text-brand-textMuted">CUT Chinhoyi</span>
            <span className="text-xs text-brand-green font-bold bg-brand-green/10 px-2 py-0.5 rounded w-max">Active Hub</span>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">What other students say</h2>
          <p className="text-sm text-brand-textMuted font-light">Confidential comments shared by peers across campuses.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {campusVoices.map((voice, idx) => (
            <Card key={idx} hover={false} delay={0.15 + idx * 0.05} className="flex flex-col justify-between gap-6 border-zinc-800 bg-[#0B0B0C]">
              <p className="italic text-sm sm:text-base font-light leading-relaxed text-zinc-300">
                "{voice.quote}"
              </p>
              <div className="flex items-center gap-3 border-t border-brand-border pt-4">
                <div className={`w-8 h-8 rounded-full bg-gradient-to-tr ${voice.avatarColor} shrink-0`} />
                <div>
                  <h4 className="text-xs font-semibold text-white">{voice.author}</h4>
                  <p className="text-[10px] text-brand-textMuted font-medium">{voice.university}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Campus Quick Access Banner */}
      <Card hover={false} className="border-brand-border bg-zinc-950 p-8 sm:p-12 text-center max-w-3xl mx-auto flex flex-col items-center gap-6">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold tracking-tight text-white">Need a quick consultation?</h3>
          <p className="text-sm text-brand-grayText max-w-md font-light leading-relaxed">
            Our clinic directory is filtered by university areas. Find opening times and get direct navigation routes in 1 tap.
          </p>
        </div>
        <Button
          onClick={() => navigate('/clinics')}
          variant="primary"
          className="gap-2"
          id="hub-clinics-cta"
        >
          <span>Find Campus Clinics</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </Card>

      {/* Footer */}
      <footer className="border-t border-brand-border pt-12 pb-6 text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <span className="font-sans font-bold text-xs tracking-[0.2em] text-white">PULSE</span>
          <span className="text-[10px] text-brand-textMuted">•</span>
          <span className="text-[10px] text-brand-textMuted uppercase tracking-wider font-semibold">For Zimbabwe Tertiary Students</span>
        </div>
        <p className="text-[10px] text-brand-textMuted font-light">
          © {new Date().getFullYear()} Pulse. Confidential mHealth support for UZ, MSU, NUST, CUT, and AU campuses.<br />
          Built in collaboration with the MASCOT mHealth Hackathon.
        </p>
      </footer>
    </div>
  );
}
