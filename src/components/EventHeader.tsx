import React, { useState } from 'react';
import { EVENT_DETAILS } from '../config';

export const EventHeader: React.FC = () => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <header className="relative z-10 w-full pt-5 sm:pt-6 pb-2 px-4 flex flex-col items-center justify-center text-center">
      {/* Brand Presenter Lockup */}
      <div className="inline-flex flex-col items-center">
        {/* Felix Plaza Brand Logo Image */}
        <div className="w-56 sm:w-64 md:w-72 max-w-full flex items-center justify-center min-h-[50px]">
          {!imgError ? (
            <img
              src={EVENT_DETAILS.presenterLogoUrl}
              alt={EVENT_DETAILS.presenter}
              referrerPolicy="no-referrer"
              crossOrigin="anonymous"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              className={`w-full h-auto object-contain max-h-16 sm:max-h-20 drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)] transition-opacity duration-200 ${
                imgLoaded ? 'opacity-100' : 'opacity-90'
              }`}
            />
          ) : (
            <span className="font-['Cormorant_Garamond'] text-2xl sm:text-3xl font-bold tracking-[0.25em] uppercase text-[#F8F0E1]">
              {EVENT_DETAILS.presenter}
            </span>
          )}
        </div>

        {/* PRESENTS Divider Line & Label */}
        <div className="flex items-center gap-3 mt-2 mb-1 w-full justify-center">
          <span className="h-px w-10 sm:w-16 bg-[#D6AD4B]/40" />
          <span className="font-['Inter'] text-[10px] sm:text-[11px] tracking-[0.35em] uppercase text-[#D6AD4B] font-medium">
            PRESENTS
          </span>
          <span className="h-px w-10 sm:w-16 bg-[#D6AD4B]/40" />
        </div>
      </div>
    </header>
  );
};
