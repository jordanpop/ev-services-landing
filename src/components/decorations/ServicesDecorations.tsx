/* ========================================
   SERVICES PAGE DECORATIONS
   Marketing, social media, followers themed
   ======================================== */

export const ServicesDecorations = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Social Icon - Top right */}
      <div 
        className="floating-chip absolute top-[3%] right-[2%] w-36 h-36 opacity-50 hidden lg:block"
      >
        <img 
          src="/images/services/social-icon.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 25px rgba(234, 122, 0, 0.4))' }}
        />
      </div>

      {/* Analytics - Left side */}
      <div 
        className="floating-chip absolute top-[18%] left-[1%] w-32 h-32 opacity-45 hidden lg:block"
      >
        <img 
          src="/images/services/analytics.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 20px rgba(20, 78, 168, 0.4))' }}
        />
      </div>

      {/* Content - Bottom right */}
      <div 
        className="floating-chip absolute bottom-[12%] right-[4%] w-28 h-28 opacity-50 hidden lg:block"
      >
        <img 
          src="/images/services/content.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 20px rgba(234, 122, 0, 0.4))' }}
        />
      </div>

      {/* Marketing - Bottom left */}
      <div 
        className="floating-chip absolute bottom-[22%] left-[6%] w-24 h-24 opacity-45 hidden lg:block"
      >
        <img 
          src="/images/services/marketing.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 18px rgba(234, 122, 0, 0.4))' }}
        />
      </div>

      {/* Small geometric accents */}
      <div className="floating-chip absolute top-[40%] right-[12%] w-14 h-14 opacity-20 hidden lg:block">
        <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
          <polygon points="28,4 52,28 28,52 4,28" stroke="#ea7a00" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="floating-chip absolute top-[55%] left-[10%] w-10 h-10 opacity-15 hidden lg:block">
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <circle cx="20" cy="20" r="16" stroke="#144ea8" strokeWidth="1" fill="none" />
        </svg>
      </div>
    </div>
  );
};

export default ServicesDecorations;
