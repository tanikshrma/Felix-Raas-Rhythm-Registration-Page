import React, { useRef, useState, useEffect } from 'react';
import { OrnamentalBackground } from './components/OrnamentalBackground';
import { EventHeader } from './components/EventHeader';
import { EventHero } from './components/EventHero';
import { RegistrationCard } from './components/RegistrationCard';
import { EventVisual } from './components/EventVisual';
import { ExperienceCard } from './components/ExperienceCard';
import { LocationBadge } from './components/LocationBadge';
import { Footer } from './components/Footer';
import { RegistrationRecord } from './types';

export default function App() {
  const formRef = useRef<HTMLDivElement>(null);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [registeredRecord, setRegisteredRecord] = useState<RegistrationRecord | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!formRef.current) return;
      const rect = formRef.current.getBoundingClientRect();
      if (rect.top < 0 && rect.bottom < 100 && !registeredRecord) {
        setShowStickyCta(true);
      } else {
        setShowStickyCta(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [registeredRecord]);

  const scrollToRegistration = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const input = formRef.current.querySelector('input');
      if (input) input.focus();
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col justify-between overflow-x-hidden font-['Inter'] text-[#F8F0E1]">
      {/* Heritage Green Textured Background */}
      <OrnamentalBackground />

      {/* Main Content Container - Maximum Width 1200–1280px */}
      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-5 pb-2 flex-1 flex flex-col justify-between">
        {/* Top Presenter Branding */}
        <EventHeader />

        {/* Event Headline */}
        <EventHero />

        {/* Main Content Area */}
        <main className="w-full my-auto py-2 sm:py-4">
          {/* Mobile Layout (Ordered: 1. Event Visual -> 2. Registration Form -> 3. The Evening Awaits) */}
          <div className="flex flex-col gap-6 lg:hidden">
            <EventVisual />
            <div ref={formRef} id="registration-section-mobile">
              <RegistrationCard onSuccessRegistered={(rec) => setRegisteredRecord(rec)} />
            </div>
            <ExperienceCard />
          </div>

          {/* Desktop 2-Column Grid (Left: Registration Form, Right: Event Visual + The Evening Awaits) */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Registration Form */}
            <div 
              ref={formRef}
              id="registration-section-desktop"
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <RegistrationCard 
                onSuccessRegistered={(rec) => setRegisteredRecord(rec)} 
              />
            </div>

            {/* Right Column: Artwork + The Evening Awaits */}
            <div className="lg:col-span-6 flex flex-col">
              <EventVisual />
              <ExperienceCard />
            </div>
          </div>
        </main>

        {/* Bottom Location Pill Badge */}
        <LocationBadge />
      </div>

      {/* Full-Width 100% Blurred Footer */}
      <Footer />

      {/* Mobile Sticky CTA */}
      {!registeredRecord && (
        <div 
          className={`lg:hidden fixed bottom-0 inset-x-0 z-40 p-3 bg-[#1A3828]/95 backdrop-blur-md border-t border-[#D6AD4B]/40 shadow-[0_-8px_24px_rgba(0,0,0,0.3)] transition-transform duration-200 ${
            showStickyCta ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <div className="max-w-md mx-auto">
            <button
              type="button"
              onClick={scrollToRegistration}
              className="w-full min-h-[48px] py-3 px-6 rounded-xl font-['Inter'] text-xs sm:text-[13px] tracking-[0.14em] uppercase font-bold text-[#244A35] bg-[#D6AD4B] hover:bg-[#E7C66A] active:scale-[0.99] shadow-[0_4px_16px_rgba(0,0,0,0.25)] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#D6AD4B]/40"
            >
              <span>REGISTER FOR FREE PASS</span>
              <span className="text-base leading-none">→</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
