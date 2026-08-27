import React, { useState } from 'react';
import { EVENT_DETAILS } from '../config';
import { Calendar, MapPin, Music, Flame } from 'lucide-react';

export const EventHero: React.FC = () => {
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <section className="relative z-10 text-center max-w-4xl mx-auto px-4 pt-1 pb-6 sm:pb-8 flex flex-col items-center">
      {/* Editorial Category Eyebrow */}
      <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
        <span className="h-px w-6 sm:w-10 bg-[#D6AD4B]/50" />
        <Flame className="w-3.5 h-3.5 text-[#D6AD4B]" />
        <span className="font-['Inter'] text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#D6AD4B] font-semibold">
          AN EVENING OF DEVOTION & MUSIC
        </span>
        <Flame className="w-3.5 h-3.5 text-[#D6AD4B]" />
        <span className="h-px w-6 sm:w-10 bg-[#D6AD4B]/50" />
      </div>

      {/* Raas Rhythm Emblem Logo Before Text */}
      <div className="w-72 sm:w-80 md:w-96 lg:w-[420px] max-w-full flex items-center justify-center min-h-[80px] my-2 sm:my-3">
        {!logoError && (
          <img
            src={EVENT_DETAILS.eventLogoUrl}
            alt="Raas Rhythm Logo"
            referrerPolicy="no-referrer"
            onLoad={() => setLogoLoaded(true)}
            onError={() => setLogoError(true)}
            className={`w-full h-auto object-contain max-h-28 sm:max-h-36 md:max-h-40 drop-shadow-[0_6px_20px_rgba(0,0,0,0.4)] transition-opacity duration-200 ${
              logoLoaded ? 'opacity-100' : 'opacity-90'
            }`}
          />
        )}
      </div>

      {/* Main Title: RAAS RHYTHM Typography */}
      <div className="relative my-1 sm:my-2">
        <h1 className="font-['Cormorant_Garamond'] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] text-[#F8F0E1] drop-shadow-[0_4px_16px_rgba(0,0,0,0.35)] leading-[1.05]">
          {EVENT_DETAILS.title}
        </h1>
        
        {/* Subtle Decorative Underline Accent */}
        <div className="flex items-center justify-center gap-2 mt-2">
          <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#D6AD4B]" />
          <Music className="w-3.5 h-3.5 text-[#D6AD4B]" />
          <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#D6AD4B]" />
        </div>
      </div>

      {/* Supporting Subtitle & Tagline */}
      <div className="mt-2 mb-4 sm:mb-5">
        <h2 className="font-['Cormorant_Garamond'] text-2xl sm:text-3xl md:text-4xl italic tracking-wide text-[#E7C66A] font-medium">
          {EVENT_DETAILS.subtitle}
        </h2>

        <p className="font-['Cormorant_Garamond'] text-base sm:text-lg md:text-xl italic text-[#F8F0E1]/85 tracking-wide mt-1">
          “{EVENT_DETAILS.tagline}”
        </p>
      </div>

      {/* Structured Date, Location & Band Metadata Ribbon */}
      <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-5 sm:px-6 py-2.5 rounded-full bg-[#1E3F2D]/85 border border-[#D6AD4B]/35 shadow-[0_4px_16px_rgba(0,0,0,0.25)] text-xs sm:text-sm font-['Inter'] tracking-wider text-[#F8F0E1]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#E7C66A] uppercase">
          <Calendar className="w-3.5 h-3.5 text-[#E7C66A]" />
          <span>{EVENT_DETAILS.dateDisplay}</span>
        </span>
        
        <span className="text-[#D6AD4B]/60 font-light">•</span>
        
        <span className="inline-flex items-center gap-1.5 text-[#F8F0E1]/90 uppercase">
          <MapPin className="w-3.5 h-3.5 text-[#E7C66A]" />
          <span>{EVENT_DETAILS.locationDisplay}</span>
        </span>

        <span className="hidden sm:inline text-[#D6AD4B]/60 font-light">•</span>

        <span className="hidden sm:inline-flex items-center gap-1.5 text-[#F8F0E1]/85 font-normal">
          <Music className="w-3.5 h-3.5 text-[#E7C66A]" />
          <span>FEATURING <strong className="font-semibold text-[#E7C66A]">{EVENT_DETAILS.band}</strong></span>
        </span>
      </div>
    </section>
  );
};
