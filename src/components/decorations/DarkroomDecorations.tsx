/* ========================================
   DARKROOM-STYLE DECORATIONS
   Floating 3D chips/cards with scroll animations
   ======================================== */

// Floating 3D chips/cards like darkroom
export const FloatingChips = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Chip 1 - Top right, large */}
      <div 
        className="floating-chip absolute top-[5%] right-[3%] w-40 h-40 opacity-60 hidden lg:block"
      >
        <img 
          src="/images/deco-chip-1.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 30px rgba(234, 122, 0, 0.3))' }}
        />
      </div>

      {/* Chip 2 - Left side, medium */}
      <div 
        className="floating-chip absolute top-[20%] left-[2%] w-32 h-32 opacity-50 hidden lg:block"
      >
        <img 
          src="/images/deco-chip-2.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 25px rgba(212, 162, 58, 0.3))' }}
        />
      </div>

      {/* Chip 3 - Bottom right, medium */}
      <div 
        className="floating-chip absolute bottom-[15%] right-[5%] w-36 h-36 opacity-45 hidden lg:block"
      >
        <img 
          src="/images/deco-chip-3.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 25px rgba(20, 78, 168, 0.3))' }}
        />
      </div>

      {/* Chip 4 - Bottom left, small */}
      <div 
        className="floating-chip absolute bottom-[25%] left-[8%] w-28 h-28 opacity-50 hidden lg:block"
      >
        <img 
          src="/images/deco-chip-4.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 20px rgba(234, 122, 0, 0.4))' }}
        />
      </div>

      {/* Small decorative shapes */}
      <div className="floating-chip absolute top-[45%] right-[15%] w-16 h-16 opacity-30 hidden lg:block">
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          <polygon points="32,4 60,32 32,60 4,32" stroke="#ea7a00" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="floating-chip absolute top-[60%] left-[15%] w-12 h-12 opacity-25 hidden lg:block">
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <circle cx="24" cy="24" r="20" stroke="#144ea8" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="floating-chip absolute bottom-[10%] left-[35%] w-20 h-20 opacity-20 hidden lg:block">
        <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
          <polygon 
            points="40,8 68,24 68,56 40,72 12,56 12,24" 
            stroke="#D4A23A" 
            strokeWidth="1" 
            fill="none" 
          />
        </svg>
      </div>
    </div>
  );
};

// Animated grid lines
export const AnimatedGrid = () => {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Horizontal lines */}
      <svg className="absolute w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(234, 122, 0, 0)" />
            <stop offset="50%" stopColor="rgba(234, 122, 0, 0.08)" />
            <stop offset="100%" stopColor="rgba(234, 122, 0, 0)" />
          </linearGradient>
        </defs>
        {[...Array(6)].map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={`${(i + 1) * 16}%`}
            x2="100%"
            y2={`${(i + 1) * 16}%`}
            stroke="url(#lineGradient)"
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* Vertical lines */}
      <svg className="absolute w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="vLineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(20, 78, 168, 0)" />
            <stop offset="50%" stopColor="rgba(20, 78, 168, 0.05)" />
            <stop offset="100%" stopColor="rgba(20, 78, 168, 0)" />
          </linearGradient>
        </defs>
        {[...Array(4)].map((_, i) => (
          <line
            key={`v-${i}`}
            x1={`${(i + 1) * 25}%`}
            y1="0"
            x2={`${(i + 1) * 25}%`}
            y2="100%"
            stroke="url(#vLineGradient)"
            strokeWidth="1"
          />
        ))}
      </svg>
    </div>
  );
};

// Corner decorations
export const CornerDecorations = () => {
  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      {/* Top left corner bracket */}
      <svg className="absolute top-8 left-8 w-12 h-12 opacity-20 hidden lg:block" viewBox="0 0 48 48" fill="none">
        <path d="M8 20 L8 8 L20 8" stroke="#ea7a00" strokeWidth="1.5" fill="none" />
        <circle cx="8" cy="8" r="2" fill="#ea7a00" />
      </svg>

      {/* Top right corner bracket */}
      <svg className="absolute top-8 right-8 w-12 h-12 opacity-20 hidden lg:block" viewBox="0 0 48 48" fill="none" style={{ transform: 'rotate(90deg)' }}>
        <path d="M8 20 L8 8 L20 8" stroke="#ea7a00" strokeWidth="1.5" fill="none" />
        <circle cx="8" cy="8" r="2" fill="#ea7a00" />
      </svg>

      {/* Bottom left corner bracket */}
      <svg className="absolute bottom-8 left-8 w-12 h-12 opacity-20 hidden lg:block" viewBox="0 0 48 48" fill="none" style={{ transform: 'rotate(-90deg)' }}>
        <path d="M8 20 L8 8 L20 8" stroke="#ea7a00" strokeWidth="1.5" fill="none" />
        <circle cx="8" cy="8" r="2" fill="#ea7a00" />
      </svg>

      {/* Bottom right corner bracket */}
      <svg className="absolute bottom-8 right-8 w-12 h-12 opacity-20 hidden lg:block" viewBox="0 0 48 48" fill="none" style={{ transform: 'rotate(180deg)' }}>
        <path d="M8 20 L8 8 L20 8" stroke="#ea7a00" strokeWidth="1.5" fill="none" />
        <circle cx="8" cy="8" r="2" fill="#ea7a00" />
      </svg>
    </div>
  );
};

// Main decoration component
export const DarkroomDecorations = () => {
  return (
    <>
      <AnimatedGrid />
      <FloatingChips />
      <CornerDecorations />
    </>
  );
};

export default DarkroomDecorations;
