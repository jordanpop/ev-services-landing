/* ========================================
   COLLABORATION PAGE DECORATIONS
   Partnership, handshake, teamwork themed
   ======================================== */

export const CollabDecorations = () => {

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">

      {/* Target - Bottom right */}
      <div 
        className="absolute bottom-[13%] right-[5%] w-28 h-28 opacity-50 hidden lg:block"
      >
        <img 
          src="/images/collab/target.png" 
          alt="" 
          className="w-full h-full object-contain"
          style={{ filter: 'drop-shadow(0 0 20px rgba(239, 68, 68, 0.4))' }}
        />
      </div>

      {/* Small accents */}
      <div className="absolute top-[44%] right-[14%] w-12 h-12 opacity-20 hidden lg:block">
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <polygon points="24,6 42,24 24,42 6,24" stroke="#144ea8" strokeWidth="1" fill="none" />
        </svg>
      </div>
    </div>
  );
};

export default CollabDecorations;