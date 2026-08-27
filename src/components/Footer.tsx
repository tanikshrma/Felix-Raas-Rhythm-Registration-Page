import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-20 w-full py-4 sm:py-5 px-4 sm:px-6 text-center border-t border-[#D6AD4B]/25 mt-6 sm:mt-8 bg-[#142C1E]/80 backdrop-blur-md shadow-[0_-4px_20px_rgba(0,0,0,0.25)]">
      <div className="w-full max-w-7xl mx-auto text-xs sm:text-[13px] text-[#F8F0E1]/80 font-['Inter'] leading-relaxed tracking-wide">
        <p>
          © 2026 Felix Plaza. All rights reserved. | Designed and Marketed by{' '}
          <span className="text-[#E7C66A] font-semibold">Creative Monk</span>.
        </p>
      </div>
    </footer>
  );
};
