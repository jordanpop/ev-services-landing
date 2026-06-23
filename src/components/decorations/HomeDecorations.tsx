/* ========================================
   HOME PAGE DECORATIONS
   Brand, content, storytelling themed
   ======================================== */

export const HomeDecorations = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Original chips - kept for consistency */}
      <div 
        className="floating-chip absolute top-[5%] right-[3%] w-36 h-36 opacity-50 hidden lg:block"
      >
        <img 
          src="/images/deco-chip-1.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 30px rgba(234, 122, 0, 0.3))' }}
        />
      </div>

      <div 
        className="floating-chip absolute top-[20%] left-[2%] w-32 h-32 opacity-45 hidden lg:block"
      >
        <img 
          src="/images/deco-chip-2.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 25px rgba(212, 162, 58, 0.3))' }}
        />
      </div>

      <div 
        className="floating-chip absolute bottom-[15%] right-[5%] w-28 h-28 opacity-45 hidden lg:block"
      >
        <img 
          src="/images/deco-chip-3.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 25px rgba(20, 78, 168, 0.3))' }}
        />
      </div>

      <div 
        className="floating-chip absolute bottom-[25%] left-[8%] w-24 h-24 opacity-40 hidden lg:block"
      >
        <img 
          src="/images/deco-chip-4.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 20px rgba(234, 122, 0, 0.4))' }}
        />
      </div>

      {/* Geometric accents */}
      <div className="floating-chip absolute top-[45%] right-[15%] w-14 h-14 opacity-20 hidden lg:block">
        <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
          <polygon points="28,4 52,28 28,52 4,28" stroke="#ea7a00" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="floating-chip absolute top-[60%] left-[12%] w-10 h-10 opacity-15 hidden lg:block">
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <circle cx="20" cy="20" r="16" stroke="#144ea8" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="floating-chip absolute bottom-[10%] left-[35%] w-16 h-16 opacity-15 hidden lg:block">
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          <polygon points="32,8 56,24 56,48 32,64 8,48 8,24" stroke="#D4A23A" strokeWidth="1" fill="none" />
        </svg>
      </div>
    </div>
  );
};

export default HomeDecorations;
