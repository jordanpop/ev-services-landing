/* ========================================
   COACHING PAGE DECORATIONS
   Personal brand, growth, learning themed
   ======================================== */

export const CoachingDecorations = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Trophy - Top right */}
      <div 
        className="floating-chip absolute top-[4%] right-[3%] w-32 h-32 opacity-50 hidden lg:block"
      >
        <img 
          src="/images/coaching/trophy.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 25px rgba(212, 162, 58, 0.4))' }}
        />
      </div>

      {/* Growth Arrow - Left side */}
      <div 
        className="floating-chip absolute top-[20%] left-[2%] w-28 h-28 opacity-45 hidden lg:block"
      >
        <img 
          src="/images/coaching/growth.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 20px rgba(234, 122, 0, 0.4))' }}
        />
      </div>

      {/* Idea - Bottom right */}
      <div 
        className="floating-chip absolute bottom-[15%] right-[5%] w-32 h-32 opacity-50 hidden lg:block"
      >
        <img 
          src="/images/coaching/idea.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 22px rgba(212, 162, 58, 0.4))' }}
        />
      </div>

      {/* Star - Bottom left */}
      <div 
        className="floating-chip absolute bottom-[25%] left-[7%] w-24 h-24 opacity-45 hidden lg:block"
      >
        <img 
          src="/images/coaching/star.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 18px rgba(212, 162, 58, 0.4))' }}
        />
      </div>

      {/* Small accents */}
      <div className="floating-chip absolute top-[45%] right-[15%] w-12 h-12 opacity-20 hidden lg:block">
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <polygon points="24,4 44,24 24,44 4,24" stroke="#D4A23A" strokeWidth="1" fill="none" />
        </svg>
      </div>
    </div>
  );
};

export default CoachingDecorations;
