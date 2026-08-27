import React, { useState } from 'react';
import { EVENT_DETAILS, ARTWORK_OPTIONS } from '../config';
import { Music, Radio, Calendar, MapPin } from 'lucide-react';

export const EventVisual: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const primaryArtwork = ARTWORK_OPTIONS[0];

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* Editorial Framed Container: Cream paper matting + thin gold inner line + subtle shadow */}
      <div className="relative w-full rounded-xl bg-[#F8F0E1] p-3 shadow-[0_8px_30px_rgba(0,0,0,0.18)] border border-[#244A35]/25">
        {/* Subtle Gold Hairline Matting Border */}
        <div className="relative rounded-lg overflow-hidden border border-[#D6AD4B]/40 bg-[#244A35]">
          {/* Main Visual Image Area */}
          <div className="relative w-full overflow-hidden bg-[#244A35] flex flex-col items-center justify-center">
            {!imageError ? (
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/12] max-h-[440px] overflow-hidden bg-[#1E3F2D] flex items-center justify-center">
                <img
                  src={primaryArtwork.src}
                  alt={`${EVENT_DETAILS.title} featuring ${EVENT_DETAILS.band}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>
            ) : (
              /* High-End Clean Editorial Typography & Traditional Poster Matting Fallback */
              <div className="relative w-full aspect-[4/3] bg-[#244A35] p-6 flex flex-col justify-between items-center text-center text-[#F8F0E1]">
                <div className="pt-2 w-36">
                  <img
                    src={EVENT_DETAILS.presenterLogoUrl}
                    alt={EVENT_DETAILS.presenter}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain max-h-12"
                  />
                </div>

                <div className="my-auto py-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#F8F0E1]/70 font-['Inter'] flex items-center justify-center gap-1.5 mb-1">
                    <Music className="w-3.5 h-3.5 text-[#D6AD4B]" />
                    <span>FEATURED BAND</span>
                  </span>
                  <h4 className="font-['Cormorant_Garamond'] text-3xl sm:text-4xl font-bold uppercase tracking-wider text-[#F8F0E1]">
                    {EVENT_DETAILS.band}
                  </h4>
                  <p className="font-['Cormorant_Garamond'] text-base italic text-[#E7C66A] mt-1">
                    Bhajan Jamming & Live Devotional Music
                  </p>
                </div>

                <div className="pb-1 text-[11px] tracking-wider uppercase text-[#F8F0E1]/70 font-['Inter'] flex items-center gap-2">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-[#D6AD4B]" /> 05 September 2026</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-[#D6AD4B]" /> Gurugram</span>
                </div>
              </div>
            )}

            {/* Bottom Dedicated Caption Bar (Placed beneath the visual, not covering it) */}
            <div className="w-full bg-[#1E3F2D] border-t border-[#D6AD4B]/35 px-4 py-2.5 flex items-center justify-between text-xs font-['Inter']">
              <div className="flex items-center gap-2">
                <Music className="w-4 h-4 text-[#D6AD4B]" />
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#D6AD4B] block leading-none mb-0.5">
                    FEATURED BAND
                  </span>
                  <span className="font-semibold text-[#F8F0E1] text-xs sm:text-sm">
                    {EVENT_DETAILS.band}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] uppercase tracking-wider text-[#F8F0E1]/70 block leading-none mb-0.5 flex items-center justify-end gap-1">
                  <Radio className="w-3 h-3 text-[#E7C66A]/70" />
                  <span>GENRE</span>
                </span>
                <span className="text-xs font-semibold text-[#E7C66A]">
                  Devotional Fusion
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Lotus Motif Resting in Bottom Right Corner */}
        <div className="absolute -bottom-2 -right-2 w-8 h-8 text-[#D98A91] opacity-20 pointer-events-none">
          <svg viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 15 C45 35 25 45 10 50 C25 55 45 65 50 85 C55 65 75 55 90 50 C75 45 55 35 50 15 Z" />
          </svg>
        </div>
      </div>
    </div>
  );
};
