/* ========================================
   BLOG PAGE DECORATIONS
   Insights, articles, knowledge themed
   ======================================== */

import { useEffect, useRef } from 'react';

export const BlogDecorations = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const scrollY = window.scrollY;
      const chips = containerRef.current.querySelectorAll('.floating-chip');
      
      chips.forEach((chip, index) => {
        const speed = 0.03 + (index * 0.01);
        const rotation = scrollY * speed * 0.3;
        const yOffset = scrollY * speed;
        const xOffset = Math.sin(scrollY * 0.001 + index * 0.5) * 8;
        (chip as HTMLElement).style.transform = `translateY(${-yOffset}px) translateX(${xOffset}px) rotate(${rotation}deg)`;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Small accents */}
      <div className="floating-chip absolute top-[42%] right-[14%] w-10 h-10 opacity-20 hidden lg:block">
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <rect x="8" y="8" width="24" height="24" stroke="#144ea8" strokeWidth="1" fill="none" />
        </svg>
      </div>
    </div>
  );
};

export default BlogDecorations;
