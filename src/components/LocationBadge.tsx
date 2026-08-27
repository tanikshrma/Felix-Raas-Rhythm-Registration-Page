import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MapPin, X, ExternalLink, Navigation, Loader2, Calendar, Clock } from 'lucide-react';
import { EVENT_DETAILS } from '../config';

export const LocationBadge: React.FC = () => {
  const [showVenueModal, setShowVenueModal] = useState(false);
  const [isMapLoading, setIsMapLoading] = useState(true);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showVenueModal) {
        setShowVenueModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showVenueModal]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (showVenueModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showVenueModal]);

  return (
    <>
      <div className="relative z-10 flex justify-center my-4">
        {/* Location Pill: Gold Background, Dark Green Text */}
        <button
          type="button"
          onClick={() => {
            setIsMapLoading(true);
            setShowVenueModal(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] rounded-full bg-[#D6AD4B] hover:bg-[#E7C66A] text-[#244A35] font-['Inter'] font-bold text-xs sm:text-[12.5px] tracking-[0.12em] uppercase transition-all duration-200 cursor-pointer shadow-[0_4px_14px_rgba(214,173,75,0.35)] hover:shadow-[0_6px_20px_rgba(214,173,75,0.5)] border border-[#F8F0E1]/40 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#D6AD4B]/35"
        >
          <MapPin className="w-4 h-4 text-[#244A35] flex-shrink-0" />
          <span>SECTOR 82A, GURUGRAM</span>
        </button>
      </div>

      {/* Interactive Map Modal Popup Portaled to document.body */}
      {showVenueModal && createPortal(
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center p-2.5 sm:p-5 bg-black/85 backdrop-blur-sm animate-fadeIn"
          onClick={() => setShowVenueModal(false)}
        >
          <div 
            className="relative w-full max-w-4xl h-[90dvh] sm:h-[85vh] max-h-[660px] bg-[#1E3F2D] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border border-[#D6AD4B]/50 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Header */}
            <div className="flex items-center justify-between px-3.5 sm:px-5 py-2.5 sm:py-3 bg-[#1E3F2D] border-b border-[#D6AD4B]/30 text-[#F8F0E1] relative z-20 flex-shrink-0">
              <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 pr-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#D6AD4B] text-[#244A35] flex items-center justify-center font-bold flex-shrink-0">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-['Cormorant_Garamond'] text-base sm:text-xl font-bold uppercase tracking-wider text-[#F8F0E1] leading-tight truncate">
                    {EVENT_DETAILS.presenter} • VENUE LOCATION
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-[#D6AD4B] font-['Inter'] truncate">
                    Sector 82A, Rampura, Gurugram (NH-48)
                  </p>
                </div>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowVenueModal(false)}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-[#F8F0E1] flex items-center justify-center transition-all cursor-pointer flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD4B]"
                aria-label="Close Map"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Map Area Container */}
            <div className="relative flex-1 w-full min-h-[200px] bg-[#e5e3df] overflow-hidden">
              {/* Map Loading Spinner */}
              {isMapLoading && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#f4f2ee]">
                  <Loader2 className="w-8 h-8 text-[#244A35] animate-spin mb-2" />
                  <span className="text-xs font-['Inter'] text-[#244A35] font-semibold tracking-wider uppercase">
                    Loading Location Map...
                  </span>
                </div>
              )}

              {/* Interactive Google Map iframe */}
              <iframe
                title="Felix Plaza Location Map"
                src={EVENT_DETAILS.embedMapUrl}
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                onLoad={() => setIsMapLoading(false)}
              />

              {/* Floating Venue Info Card (Responsive overlay with safe margins) */}
              <div className="absolute top-2.5 left-2.5 right-2.5 sm:right-auto sm:top-3 sm:left-3 z-10 sm:max-w-[320px] bg-[#FFFDF7]/95 backdrop-blur-md text-[#294936] p-2.5 sm:p-4 rounded-xl shadow-[0_6px_20px_rgba(0,0,0,0.18)] border border-[#D6AD4B]/50 font-['Inter']">
                <div className="flex items-start gap-2 sm:gap-2.5">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-[#244A35] text-[#F8F0E1] flex-shrink-0 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E7C66A]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-['Cormorant_Garamond'] text-base sm:text-xl font-bold uppercase text-[#244A35] leading-tight truncate">
                      Felix Plaza
                    </h4>
                    <p className="text-[11px] sm:text-[12px] text-[#294936]/80 mt-0.5 leading-tight sm:leading-snug">
                      Sector 82A, Rampura, Gurugram, Haryana 122004
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-[#315B42] font-semibold mt-0.5 truncate">
                      Near AapnoGhar & Hyatt Regency (NH-48)
                    </p>
                  </div>
                </div>

                <div className="mt-2.5 sm:mt-3 pt-2 sm:pt-2.5 border-t border-[#D6AD4B]/30 flex items-center justify-between gap-2">
                  <a
                    href={EVENT_DETAILS.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 sm:py-2 px-3 min-h-[34px] sm:min-h-[38px] rounded-lg bg-[#244A35] hover:bg-[#1A3828] active:scale-95 text-[#F8F0E1] text-[11px] sm:text-xs font-bold tracking-wider uppercase font-['Inter'] transition-all shadow-sm"
                  >
                    <Navigation className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" />
                    <span>Directions</span>
                  </a>
                  <a
                    href={EVENT_DETAILS.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center p-1.5 sm:p-2 min-h-[34px] min-w-[34px] sm:min-h-[38px] sm:min-w-[38px] rounded-lg border border-[#244A35]/30 hover:bg-[#244A35]/10 active:scale-95 text-[#244A35] transition-all"
                    title="Open in Google Maps"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Modal Navigation & Quick Guide Bar */}
            <div className="px-3.5 sm:px-5 py-2.5 sm:py-3 bg-[#1E3F2D] border-t border-[#D6AD4B]/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-3 text-xs font-['Inter'] text-[#F8F0E1]/90 relative z-20 flex-shrink-0">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3 text-[11px] sm:text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#E7C66A]">
                  <Calendar className="w-3.5 h-3.5" />
                  <span><strong>Date:</strong> 05 September 2026</span>
                </span>
                <span className="text-[#D6AD4B]/50">•</span>
                <span className="inline-flex items-center gap-1.5 text-[#F8F0E1]/90">
                  <Clock className="w-3.5 h-3.5 text-[#E7C66A]" />
                  <span>6:30 PM Onwards</span>
                </span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <a
                  href={EVENT_DETAILS.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-2 px-4 min-h-[38px] sm:min-h-[40px] rounded-lg bg-[#D6AD4B] hover:bg-[#E7C66A] active:scale-95 text-[#244A35] font-bold text-xs tracking-wider uppercase font-['Inter'] transition-all shadow-sm flex-shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Open Full Google Map</span>
                </a>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};
