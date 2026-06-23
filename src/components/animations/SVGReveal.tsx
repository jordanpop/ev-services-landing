'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SVGRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function SVGReveal({ children, className = '', delay = 0 }: SVGRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create mask reveal animation
      gsap.fromTo(
        overlayRef.current,
        {
          clipPath: 'inset(0 0 0 0)',
        },
        {
          clipPath: 'inset(0 0 0 100%)',
          duration: 1.2,
          delay,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Scale up the content slightly
      const contentEl = containerRef.current?.querySelector('.reveal-content');
      if (contentEl) {
        gsap.fromTo(
          contentEl,
          {
            scale: 0.95,
            opacity: 0.8,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 1,
            delay: delay + 0.3,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <div className="reveal-content">
        {children}
      </div>
      {/* Reveal overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-r from-[#ea7a00] to-[#144ea8] z-10"
      />
    </div>
  );
}
