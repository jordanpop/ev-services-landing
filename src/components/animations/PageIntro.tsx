/* ========================================
   PAGE INTRO ANIMATION - FAST VERSION
   Total duration: ~1.2 seconds
   ======================================== */

import { useEffect, useState, useRef } from 'react';

interface PageIntroProps {
  onComplete?: () => void;
}

// Random characters for typing effect
const RANDOM_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';

export default function PageIntro({ onComplete }: PageIntroProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [scale, setScale] = useState(2.5);
  const [blur, setBlur] = useState(15);
  const [opacity, setOpacity] = useState(0);
  const [subtitleText, setSubtitleText] = useState('');
  const hasStarted = useRef(false);

  const targetSubtitle = 'CONTENT MARKETING | PERSONAL BRAND';

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    // Phase 1: Quick scale in (0-400ms)
    const animateIn = () => {
      const startTime = Date.now();
      const duration = 400;

      const step = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setScale(2.5 - eased * 1.5); // 2.5 -> 1
        setBlur(15 - eased * 15); // 15 -> 0
        setOpacity(eased);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          // Start subtitle typing immediately
          startSubtitleTyping();
        }
      };

      requestAnimationFrame(step);
    };

    // Subtitle typing - fast (400-700ms)
    const startSubtitleTyping = () => {
      let iteration = 0;
      const maxIterations = targetSubtitle.length;
      
      const typeInterval = setInterval(() => {
        setSubtitleText(
          targetSubtitle
            .split('')
            .map((char, index) => {
              if (char === ' ' || char === '|') return char;
              if (index < iteration) {
                return targetSubtitle[index];
              }
              return RANDOM_CHARS[Math.floor(Math.random() * RANDOM_CHARS.length)];
            })
            .join('')
        );

        iteration++;

        if (iteration >= maxIterations) {
          clearInterval(typeInterval);
          setSubtitleText(targetSubtitle);
          // Quick hold then exit
          setTimeout(animateOut, 200);
        }
      }, 15);
    };

    // Phase 2: Quick scale out (700-1000ms)
    const animateOut = () => {
      const startTime = Date.now();
      const duration = 300;

      const step = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = progress * progress;

        setScale(1 + eased * 0.3);
        setOpacity(1 - eased);
        setBlur(eased * 10);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setIsVisible(false);
          onComplete?.();
        }
      };

      requestAnimationFrame(step);
    };

    animateIn();
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">
      {/* Grid background */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(234, 122, 0, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(234, 122, 0, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      
      {/* Glow orb */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(234, 122, 0, 0.15) 0%, transparent 60%)',
          filter: 'blur(50px)',
        }}
      />

      {/* Main content */}
      <div
        className="text-center relative z-10"
        style={{
          transform: `scale(${scale})`,
          filter: `blur(${blur}px)`,
          opacity,
          transition: 'none',
        }}
      >
        {/* Main Title */}
        <h1 
          className="font-mono text-white tracking-tighter"
          style={{
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            fontWeight: 700,
            letterSpacing: '0.15em',
            textShadow: '0 0 40px rgba(234, 122, 0, 0.3)',
          }}
        >
          EV GROUP
        </h1>
        
        {/* Dash line */}
        <div 
          className="mx-auto my-3"
          style={{
            width: '50px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #ea7a00, transparent)',
          }}
        />
        
        {/* Subtitle with random typing effect */}
        <p 
          className="font-mono text-gray-500 tracking-widest"
          style={{
            fontSize: 'clamp(0.625rem, 1.2vw, 0.875rem)',
            letterSpacing: '0.2em',
            minHeight: '1.5em',
          }}
        >
          {subtitleText || '\u00A0'}
        </p>
      </div>

      {/* Corner decorations */}
      <svg className="absolute top-10 left-10 w-10 h-10 opacity-30" viewBox="0 0 40 40" fill="none">
        <path d="M8 16 L8 8 L16 8" stroke="#ea7a00" strokeWidth="1" fill="none" />
        <circle cx="8" cy="8" r="2" fill="#ea7a00" />
      </svg>
      
      <svg className="absolute bottom-10 right-10 w-10 h-10 opacity-30" viewBox="0 0 40 40" fill="none" style={{ transform: 'rotate(180deg)' }}>
        <path d="M8 16 L8 8 L16 8" stroke="#ea7a00" strokeWidth="1" fill="none" />
        <circle cx="8" cy="8" r="2" fill="#ea7a00" />
      </svg>
    </div>
  );
}
