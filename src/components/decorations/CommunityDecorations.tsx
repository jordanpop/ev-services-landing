
export const CommunityDecorations = () => {
  // Remove the useEffect hook entirely - no scroll animations
  
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">


      {/* Chat - Left side */}
      <div 
        className="absolute top-[19%] left-[25%] w-28 h-40 opacity-45 hidden lg:block"
        // Removed: floating-chip class and animation style
      >
        <img 
          src="/images/community/chat.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 20px rgba(34, 197, 94, 0.4))' }}
        />
      </div>

      {/* Network - Bottom right */}
      <div 
        className="absolute bottom-[13%] right-[5%] w-32 h-32 opacity-50 hidden lg:block"
        // Removed: floating-chip class and animation style
      >
        <img 
          src="/images/community/network.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 22px rgba(147, 51, 234, 0.4))' }}
        />
      </div>

      {/* Heart - Bottom left */}
      <div 
        className="absolute bottom-[23%] left-[7%] w-24 h-24 opacity-45 hidden lg:block"
        // Removed: floating-chip class and animation style
      >
        <img 
          src="/images/community/heart.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 18px rgba(239, 68, 68, 0.4))' }}
        />
      </div>

      {/* Small accents */}
      <div className="absolute top-[44%] right-[13%] w-12 h-12 opacity-20 hidden lg:block">
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <circle cx="24" cy="24" r="18" stroke="#22c55e" strokeWidth="1" fill="none" />
        </svg>
      </div>
    </div>
  );
};

export default CommunityDecorations;