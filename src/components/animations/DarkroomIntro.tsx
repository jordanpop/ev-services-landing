'use client';

import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';

interface DarkroomIntroProps {
  onComplete?: () => void;
}

export default function DarkroomIntro({ onComplete }: DarkroomIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsVisible(false);
          onComplete?.();
        }
      });

      // Initial state - text scaled up and blurred
      gsap.set(textRef.current, {
        scale: 3,
        filter: 'blur(20px)',
        opacity: 0
      });

      // Animate in - scale down, remove blur
      tl.to(textRef.current, {
        scale: 1,
        filter: 'blur(0px)',
        opacity: 1,
        duration: 1.5,
        ease: 'power3.out'
      });

      // Hold for a moment
      tl.to({}, { duration: 0.8 });

      // Animate out - scale up and fade
      tl.to(textRef.current, {
        scale: 1.5,
        opacity: 0,
        filter: 'blur(10px)',
        duration: 0.8,
        ease: 'power2.in'
      });

      // Fade out container
      tl.to(containerRef.current, {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.inOut'
      }, '-=0.3');

    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
    >
      <div
        ref={textRef}
        className="text-center"
      >
        <h1 className="text-5xl sm:text-7xl lg:text-9xl font-bold tracking-tighter text-white">
          EV GROUP
        </h1>
        <p className="mt-4 text-sm sm:text-base text-gray-500 tracking-[0.3em] uppercase">
          Content Marketing Studio
        </p>
      </div>
    </div>
  );
}
