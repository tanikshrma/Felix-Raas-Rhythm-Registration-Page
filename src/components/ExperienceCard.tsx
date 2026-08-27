import React from 'react';
import { EXPERIENCE_POINTS } from '../config';
import { Music, Mic2, Flame, Users, Building2 } from 'lucide-react';

const ICONS_MAP: Record<string, React.ReactNode> = {
  '01': <Music className="w-4 h-4 text-[#E7C66A]" />,
  '02': <Mic2 className="w-4 h-4 text-[#E7C66A]" />,
  '03': <Flame className="w-4 h-4 text-[#E7C66A]" />,
  '04': <Users className="w-4 h-4 text-[#E7C66A]" />,
};

export const ExperienceCard: React.FC = () => {
  return (
    <div className="relative w-full mt-6 sm:mt-7">
      {/* Luxury Evening Experience Card Container with Open Airy Padding */}
      <div className="relative rounded-2xl bg-[#1E3F2D]/95 border border-[#D6AD4B]/35 p-6 sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.25)] text-[#F8F0E1] overflow-hidden">
        {/* Subtle Ambient Background Gradient & Corner Accents */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#D6AD4B]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-2 rounded-xl border border-[#D6AD4B]/15 pointer-events-none" />

        {/* Section Header with Generous Spacing */}
        <div className="text-center sm:text-left mb-6 sm:mb-7 pb-4 border-b border-[#D6AD4B]/20 relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-1.5 mb-1">
              <Flame className="w-3.5 h-3.5 text-[#D6AD4B]" />
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D6AD4B] font-['Inter']">
                CURATED GATHERING
              </span>
            </div>
            <h4 className="font-['Cormorant_Garamond'] text-2xl sm:text-3xl font-bold tracking-wider text-[#F8F0E1] uppercase">
              THE EVENING AWAITS
            </h4>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-[#D6AD4B]/80 text-xs font-['Inter']">
            <Building2 className="w-3.5 h-3.5 text-[#D6AD4B]" />
            <span className="tracking-widest uppercase text-[10px]">Felix Plaza</span>
          </div>
        </div>

        {/* 4 Spacious, Elegantly Paved Experience Tiles with Context-Specific Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 relative z-10">
          {EXPERIENCE_POINTS.map((point) => (
            <div
              key={point.number}
              className="group relative rounded-xl bg-[#244A35]/80 hover:bg-[#244A35] border border-[#D6AD4B]/20 hover:border-[#D6AD4B]/40 p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between"
            >
              {/* Absolute Top-Right Card Number */}
              <span className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 font-['Cormorant_Garamond'] text-xl sm:text-2xl font-bold text-[#D6AD4B]/50 group-hover:text-[#E7C66A] tracking-wider transition-colors select-none pointer-events-none">
                {point.number}
              </span>

              {/* Top Row: Contextual Icon + Item Title */}
              <div className="flex items-center gap-3 sm:gap-3.5 mb-2.5 pr-8 sm:pr-9">
                {/* Circular Gold Foil Accent Icon Badge */}
                <div className="w-9 h-9 rounded-full bg-[#1E3F2D] border border-[#D6AD4B] flex items-center justify-center shadow-inner flex-shrink-0 group-hover:scale-105 transition-transform">
                  {ICONS_MAP[point.number] || <Music className="w-4 h-4 text-[#E7C66A]" />}
                </div>

                <h5 className="font-['Cormorant_Garamond'] text-lg sm:text-xl font-bold text-[#F8F0E1] tracking-wide group-hover:text-[#E7C66A] transition-colors leading-snug">
                  {point.title}
                </h5>
              </div>

              {/* Generously Spaced, Readable Description */}
              <p className="text-[13px] sm:text-[13.5px] text-[#F8F0E1]/85 leading-relaxed font-['Inter'] pl-0.5">
                {point.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Prominent Editorial Quotation Banner */}
        <div className="mt-6 sm:mt-7 pt-5 border-t border-[#D6AD4B]/20 text-center relative z-10">
          <div className="inline-flex items-center gap-3 w-full justify-center">
            <span className="h-px w-10 sm:w-16 bg-[#D6AD4B]/40" />
            <Music className="w-4 h-4 text-[#D6AD4B]/70" />
            <p className="font-['Cormorant_Garamond'] text-xl sm:text-2xl italic text-[#E7C66A] font-medium tracking-wide">
              “Come for the music. Stay for the feeling.”
            </p>
            <Music className="w-4 h-4 text-[#D6AD4B]/70" />
            <span className="h-px w-10 sm:w-16 bg-[#D6AD4B]/40" />
          </div>
        </div>
      </div>
    </div>
  );
};
