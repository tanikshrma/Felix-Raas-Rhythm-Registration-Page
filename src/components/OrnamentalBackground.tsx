import React from 'react';

export const OrnamentalBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#1E3F2D]" aria-hidden="true">
      {/* Layer 1: Deep Royal Heritage Emerald Base with Ambient Stage Lighting */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 90% 60% at 50% 15%, #2B573E 0%, #204531 45%, #152E20 100%)
          `
        }}
      />

      {/* Layer 2: Subtle Warm Gilded Amber / Lantern Glow in the Upper Center */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen"
        style={{
          background: `
            radial-gradient(circle 800px at 50% 20%, rgba(214, 173, 75, 0.18) 0%, rgba(214, 173, 75, 0.05) 50%, transparent 80%),
            radial-gradient(circle 600px at 50% 75%, rgba(214, 173, 75, 0.08) 0%, transparent 60%)
          `
        }}
      />

      {/* Layer 3: High-End Archival Cotton / Laid Paper Grain Texture */}
      <div 
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paperNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paperNoise)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Layer 4: Royal Indian Jaali (Lattice) Seamless Textile Watermark */}
      <div 
        className="absolute inset-0 opacity-[0.035] mix-blend-screen pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23D6AD4B' stroke-width='0.75'%3E%3Cpath d='M40 0 L80 40 L40 80 L0 40 Z'/%3E%3Cpath d='M40 10 L70 40 L40 70 L10 40 Z' stroke-dasharray='1 2'/%3E%3Ccircle cx='40' cy='40' r='12'/%3E%3Ccircle cx='40' cy='40' r='5' fill='%23D6AD4B' fill-opacity='0.25'/%3E%3Ccircle cx='0' cy='0' r='6'/%3E%3Ccircle cx='80' cy='0' r='6'/%3E%3Ccircle cx='0' cy='80' r='6'/%3E%3Ccircle cx='80' cy='80' r='6'/%3E%3Cpath d='M0 40 Q20 30 40 40 Q60 50 80 40' stroke-opacity='0.5'/%3E%3Cpath d='M40 0 Q30 20 40 40 Q50 60 40 80' stroke-opacity='0.5'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Layer 5: Central Raas Sacred Geometry / Bhajan Mandala Disc (Watermark behind stage) */}
      <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] opacity-[0.045] pointer-events-none text-[#D6AD4B]">
        <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" className="w-full h-full">
          {/* Concentric Celestial Rings */}
          <circle cx="100" cy="100" r="95" strokeWidth="0.5" strokeDasharray="3 3" />
          <circle cx="100" cy="100" r="88" strokeWidth="1" />
          <circle cx="100" cy="100" r="76" strokeWidth="0.75" />
          <circle cx="100" cy="100" r="62" strokeWidth="0.5" strokeDasharray="2 2" />
          <circle cx="100" cy="100" r="48" strokeWidth="1" />
          <circle cx="100" cy="100" r="32" strokeWidth="0.75" />
          <circle cx="100" cy="100" r="16" strokeWidth="1.25" />
          
          {/* 16-Petal Divine Lotus Rays */}
          <g strokeWidth="0.75">
            {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map((angle, i) => (
              <g key={i} transform={`rotate(${angle} 100 100)`}>
                <path d="M100 38 C94 52 94 65 100 76 C106 65 106 52 100 38 Z" fill="currentColor" fillOpacity="0.08" />
                <path d="M100 12 C96 22 96 30 100 38 C104 30 104 22 100 12 Z" />
                <circle cx="100" cy="24" r="1.5" fill="currentColor" />
              </g>
            ))}
          </g>
          
          {/* Inner 8-point Chhand Star */}
          <polygon points="100,52 112,88 148,100 112,112 100,148 88,112 52,100 88,88" strokeWidth="0.75" />
          <polygon points="100,64 125,75 136,100 125,125 100,136 75,125 64,100 75,75" strokeWidth="0.5" strokeDasharray="2 1" />
        </svg>
      </div>

      {/* Layer 6: Handcrafted Royal Gold Foil Corner Cartouches */}
      {/* Top Left Corner Cartouche */}
      <div className="absolute top-2 left-2 sm:top-4 sm:left-4 w-40 sm:w-56 h-40 sm:h-56 pointer-events-none opacity-[0.22] text-[#D6AD4B]">
        <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" className="w-full h-full">
          {/* Outer Corner Frame */}
          <path d="M0 0 L160 0 C140 10 120 30 110 55 C100 80 80 100 55 110 C30 120 10 140 0 160 Z" strokeWidth="0.8" />
          {/* Inner Ornate Filigree Arch */}
          <path d="M8 8 L120 8 C105 20 90 35 80 55 C70 75 55 90 35 105 C20 115 8 120 8 120 Z" strokeWidth="1" strokeDasharray="3 2" />
          {/* Corner Floral Rosette */}
          <circle cx="28" cy="28" r="14" strokeWidth="1" />
          <circle cx="28" cy="28" r="8" strokeWidth="0.75" fill="currentColor" fillOpacity="0.15" />
          <circle cx="28" cy="28" r="3" fill="currentColor" />
          <path d="M28 8 L28 48 M8 28 L48 28" strokeWidth="0.75" />
          {/* Delicate Lotus Tendrils */}
          <path d="M28 42 C45 42 60 55 65 72" strokeWidth="1" strokeLinecap="round" />
          <path d="M42 28 C42 45 55 60 72 65" strokeWidth="1" strokeLinecap="round" />
          <circle cx="65" cy="72" r="2" fill="currentColor" />
          <circle cx="72" cy="65" r="2" fill="currentColor" />
        </svg>
      </div>

      {/* Top Right Corner Cartouche */}
      <div className="absolute top-2 right-2 sm:top-4 sm:right-4 w-40 sm:w-56 h-40 sm:h-56 pointer-events-none opacity-[0.22] text-[#D6AD4B] scale-x-[-1]">
        <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" className="w-full h-full">
          <path d="M0 0 L160 0 C140 10 120 30 110 55 C100 80 80 100 55 110 C30 120 10 140 0 160 Z" strokeWidth="0.8" />
          <path d="M8 8 L120 8 C105 20 90 35 80 55 C70 75 55 90 35 105 C20 115 8 120 8 120 Z" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="28" cy="28" r="14" strokeWidth="1" />
          <circle cx="28" cy="28" r="8" strokeWidth="0.75" fill="currentColor" fillOpacity="0.15" />
          <circle cx="28" cy="28" r="3" fill="currentColor" />
          <path d="M28 8 L28 48 M8 28 L48 28" strokeWidth="0.75" />
          <path d="M28 42 C45 42 60 55 65 72" strokeWidth="1" strokeLinecap="round" />
          <path d="M42 28 C42 45 55 60 72 65" strokeWidth="1" strokeLinecap="round" />
          <circle cx="65" cy="72" r="2" fill="currentColor" />
          <circle cx="72" cy="65" r="2" fill="currentColor" />
        </svg>
      </div>

      {/* Bottom Left Corner Cartouche */}
      <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 w-40 sm:w-56 h-40 sm:h-56 pointer-events-none opacity-[0.22] text-[#D6AD4B] scale-y-[-1]">
        <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" className="w-full h-full">
          <path d="M0 0 L160 0 C140 10 120 30 110 55 C100 80 80 100 55 110 C30 120 10 140 0 160 Z" strokeWidth="0.8" />
          <path d="M8 8 L120 8 C105 20 90 35 80 55 C70 75 55 90 35 105 C20 115 8 120 8 120 Z" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="28" cy="28" r="14" strokeWidth="1" />
          <circle cx="28" cy="28" r="8" strokeWidth="0.75" fill="currentColor" fillOpacity="0.15" />
          <circle cx="28" cy="28" r="3" fill="currentColor" />
          <path d="M28 8 L28 48 M8 28 L48 28" strokeWidth="0.75" />
          <path d="M28 42 C45 42 60 55 65 72" strokeWidth="1" strokeLinecap="round" />
          <path d="M42 28 C42 45 55 60 72 65" strokeWidth="1" strokeLinecap="round" />
          <circle cx="65" cy="72" r="2" fill="currentColor" />
          <circle cx="72" cy="65" r="2" fill="currentColor" />
        </svg>
      </div>

      {/* Bottom Right Corner Cartouche */}
      <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 w-40 sm:w-56 h-40 sm:h-56 pointer-events-none opacity-[0.22] text-[#D6AD4B] scale-x-[-1] scale-y-[-1]">
        <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" className="w-full h-full">
          <path d="M0 0 L160 0 C140 10 120 30 110 55 C100 80 80 100 55 110 C30 120 10 140 0 160 Z" strokeWidth="0.8" />
          <path d="M8 8 L120 8 C105 20 90 35 80 55 C70 75 55 90 35 105 C20 115 8 120 8 120 Z" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="28" cy="28" r="14" strokeWidth="1" />
          <circle cx="28" cy="28" r="8" strokeWidth="0.75" fill="currentColor" fillOpacity="0.15" />
          <circle cx="28" cy="28" r="3" fill="currentColor" />
          <path d="M28 8 L28 48 M8 28 L48 28" strokeWidth="0.75" />
          <path d="M28 42 C45 42 60 55 65 72" strokeWidth="1" strokeLinecap="round" />
          <path d="M42 28 C42 45 55 60 72 65" strokeWidth="1" strokeLinecap="round" />
          <circle cx="65" cy="72" r="2" fill="currentColor" />
          <circle cx="72" cy="65" r="2" fill="currentColor" />
        </svg>
      </div>

      {/* Layer 7: Luxury Stationery Double Hairline Gold Border with Corner Diamonds */}
      <div className="absolute inset-3 sm:inset-5 border border-[#D6AD4B]/20 pointer-events-none rounded-xl" />
      <div className="absolute inset-4 sm:inset-6 border border-[#D6AD4B]/10 pointer-events-none rounded-lg" />

      {/* Layer 8: Vignette for Deep Edge Luxury Contrast */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 140px rgba(10, 26, 17, 0.65)'
        }}
      />
    </div>
  );
};
