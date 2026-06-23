'use client';

import { useEffect, useRef, useState } from 'react';

interface TextScrambleProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
}

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

export default function TextScramble({ 
  text, 
  className = '', 
  delay = 0,
  duration = 1.5 
}: TextScrambleProps) {
  const [displayText, setDisplayText] = useState('');
  const containerRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    
    const timeout = setTimeout(() => {
      hasAnimated.current = true;
      let iteration = 0;
      const totalIterations = text.length * 3;
      
      const interval = setInterval(() => {
        setDisplayText(
          text
            .split('')
            .map((char, index) => {
              if (char === ' ') return ' ';
              if (index < iteration / 3) {
                return text[index];
              }
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );
        
        iteration++;
        
        if (iteration >= totalIterations) {
          clearInterval(interval);
          setDisplayText(text);
        }
      }, (duration * 1000) / totalIterations);

      return () => clearInterval(interval);
    }, delay * 1000);

    return () => clearTimeout(timeout);
  }, [text, delay, duration]);

  return (
    <span ref={containerRef} className={`inline-block ${className}`}>
      {displayText || text.split('').map(() => ' ').join('')}
    </span>
  );
}
