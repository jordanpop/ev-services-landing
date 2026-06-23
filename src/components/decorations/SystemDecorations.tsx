/* ========================================
   SYSTEM DECORATIONS
   Futuristic, high-tech SVG decorations
   for professional content marketing feel
   ======================================== */

import React from 'react';

interface DecoProps {
  className?: string;
  size?: number;
  color?: string;
}

// Hexagon Grid Pattern
export const HexagonGrid: React.FC<DecoProps> = ({ 
  className = '', 
  size = 200,
  color = 'rgba(234, 122, 0, 0.15)'
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <pattern id="hexPattern" x="0" y="0" width="40" height="35" patternUnits="userSpaceOnUse">
        <path
          d="M20 0L37.32 10V30L20 40L2.68 30V10L20 0Z"
          stroke={color}
          strokeWidth="0.5"
          fill="none"
        />
      </pattern>
    </defs>
    <rect width="200" height="200" fill="url(#hexPattern)" />
  </svg>
);

// Circular Progress Ring
export const ProgressRing: React.FC<DecoProps> = ({ 
  className = '', 
  size = 150,
  color = '#ea7a00'
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 150 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Outer ring */}
    <circle
      cx="75"
      cy="75"
      r="70"
      stroke={color}
      strokeWidth="0.5"
      fill="none"
      opacity="0.3"
    />
    {/* Progress arc */}
    <circle
      cx="75"
      cy="75"
      r="70"
      stroke={color}
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeDasharray="330 440"
      transform="rotate(-90 75 75)"
      opacity="0.8"
    />
    {/* Inner ring */}
    <circle
      cx="75"
      cy="75"
      r="55"
      stroke={color}
      strokeWidth="0.5"
      fill="none"
      opacity="0.2"
    />
    {/* Center dot */}
    <circle cx="75" cy="75" r="4" fill={color} opacity="0.6" />
    {/* Tick marks */}
    {[...Array(12)].map((_, i) => (
      <line
        key={i}
        x1="75"
        y1="10"
        x2="75"
        y2="15"
        stroke={color}
        strokeWidth="1"
        opacity="0.4"
        transform={`rotate(${i * 30} 75 75)`}
      />
    ))}
  </svg>
);

// Data Flow Lines
export const DataFlow: React.FC<DecoProps> = ({ 
  className = '', 
  size = 200,
  color = '#ea7a00'
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Main horizontal lines */}
    <line x1="0" y1="40" x2="200" y2="40" stroke={color} strokeWidth="0.5" opacity="0.3" />
    <line x1="0" y1="100" x2="200" y2="100" stroke={color} strokeWidth="0.5" opacity="0.5" />
    <line x1="0" y1="160" x2="200" y2="160" stroke={color} strokeWidth="0.5" opacity="0.3" />
    
    {/* Vertical connectors */}
    <line x1="50" y1="40" x2="50" y2="100" stroke={color} strokeWidth="0.5" opacity="0.2" />
    <line x1="100" y1="100" x2="100" y2="160" stroke={color} strokeWidth="0.5" opacity="0.2" />
    <line x1="150" y1="40" x2="150" y2="100" stroke={color} strokeWidth="0.5" opacity="0.2" />
    
    {/* Nodes */}
    <circle cx="50" cy="40" r="3" fill={color} opacity="0.6" />
    <circle cx="100" cy="100" r="4" fill={color} opacity="0.8" />
    <circle cx="150" cy="40" r="3" fill={color} opacity="0.6" />
    <circle cx="50" cy="100" r="3" fill={color} opacity="0.6" />
    <circle cx="100" cy="160" r="3" fill={color} opacity="0.6" />
    <circle cx="150" cy="100" r="3" fill={color} opacity="0.6" />
    
    {/* Animated pulse dots */}
    <circle cx="100" cy="100" r="8" stroke={color} strokeWidth="0.5" fill="none" opacity="0.3">
      <animate attributeName="r" values="8;12;8" dur="3s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" />
    </circle>
  </svg>
);

// Geometric Crosshair
export const Crosshair: React.FC<DecoProps> = ({ 
  className = '', 
  size = 120,
  color = '#D4A23A'
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Outer circle */}
    <circle cx="60" cy="60" r="55" stroke={color} strokeWidth="0.5" fill="none" opacity="0.3" />
    {/* Inner circle */}
    <circle cx="60" cy="60" r="35" stroke={color} strokeWidth="0.5" fill="none" opacity="0.2" />
    {/* Crosshair lines */}
    <line x1="60" y1="5" x2="60" y2="30" stroke={color} strokeWidth="1" opacity="0.5" />
    <line x1="60" y1="90" x2="60" y2="115" stroke={color} strokeWidth="1" opacity="0.5" />
    <line x1="5" y1="60" x2="30" y2="60" stroke={color} strokeWidth="1" opacity="0.5" />
    <line x1="90" y1="60" x2="115" y2="60" stroke={color} strokeWidth="1" opacity="0.5" />
    {/* Center target */}
    <circle cx="60" cy="60" r="5" stroke={color} strokeWidth="1.5" fill="none" opacity="0.8" />
    <circle cx="60" cy="60" r="2" fill={color} opacity="0.6" />
    {/* Corner brackets */}
    <path d="M20 20 L20 35 M20 20 L35 20" stroke={color} strokeWidth="1" opacity="0.4" />
    <path d="M100 20 L100 35 M100 20 L85 20" stroke={color} strokeWidth="1" opacity="0.4" />
    <path d="M20 100 L20 85 M20 100 L35 100" stroke={color} strokeWidth="1" opacity="0.4" />
    <path d="M100 100 L100 85 M100 100 L85 100" stroke={color} strokeWidth="1" opacity="0.4" />
  </svg>
);

// Orbital Rings
export const OrbitalRings: React.FC<DecoProps> = ({ 
  className = '', 
  size = 180,
  color = '#ea7a00'
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 180 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Main ring */}
    <ellipse
      cx="90"
      cy="90"
      rx="80"
      ry="30"
      stroke={color}
      strokeWidth="0.5"
      fill="none"
      opacity="0.4"
      transform="rotate(-20 90 90)"
    />
    {/* Secondary ring */}
    <ellipse
      cx="90"
      cy="90"
      rx="80"
      ry="30"
      stroke={color}
      strokeWidth="0.5"
      fill="none"
      opacity="0.3"
      transform="rotate(40 90 90)"
    />
    {/* Tertiary ring */}
    <ellipse
      cx="90"
      cy="90"
      rx="80"
      ry="30"
      stroke={color}
      strokeWidth="0.5"
      fill="none"
      opacity="0.2"
      transform="rotate(100 90 90)"
    />
    {/* Center sphere */}
    <circle cx="90" cy="90" r="8" fill={color} opacity="0.5" />
    {/* Orbital dots */}
    <circle cx="90" cy="20" r="3" fill={color} opacity="0.6" />
    <circle cx="160" cy="90" r="3" fill={color} opacity="0.6" />
    <circle cx="90" cy="160" r="3" fill={color} opacity="0.6" />
    <circle cx="20" cy="90" r="3" fill={color} opacity="0.6" />
  </svg>
);

// Matrix Dots
export const MatrixDots: React.FC<DecoProps> = ({ 
  className = '', 
  size = 150,
  color = '#ea7a00'
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 150 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {[...Array(5)].map((_, row) =>
      [...Array(5)].map((_, col) => {
        const opacity = 0.1 + Math.random() * 0.4;
        return (
          <circle
            key={`${row}-${col}`}
            cx={15 + col * 30}
            cy={15 + row * 30}
            r={2 + Math.random() * 2}
            fill={color}
            opacity={opacity}
          />
        );
      })
    )}
    {/* Connecting lines */}
    <line x1="15" y1="15" x2="45" y2="15" stroke={color} strokeWidth="0.3" opacity="0.2" />
    <line x1="75" y1="45" x2="105" y2="45" stroke={color} strokeWidth="0.3" opacity="0.2" />
    <line x1="45" y1="75" x2="75" y2="75" stroke={color} strokeWidth="0.3" opacity="0.2" />
    <line x1="105" y1="105" x2="135" y2="105" stroke={color} strokeWidth="0.3" opacity="0.2" />
  </svg>
);

// Corner Frame
export const CornerFrame: React.FC<DecoProps> = ({ 
  className = '', 
  size = 100,
  color = '#D4A23A'
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* L-shaped corner */}
    <path
      d="M5 35 L5 5 L35 5"
      stroke={color}
      strokeWidth="1.5"
      fill="none"
      opacity="0.6"
      strokeLinecap="round"
    />
    {/* Inner accent */}
    <path
      d="M5 25 L5 5 L25 5"
      stroke={color}
      strokeWidth="0.5"
      fill="none"
      opacity="0.3"
      strokeLinecap="round"
    />
    {/* Corner dot */}
    <circle cx="5" cy="5" r="2" fill={color} opacity="0.8" />
  </svg>
);

// Waveform Lines
export const Waveform: React.FC<DecoProps> = ({ 
  className = '', 
  size = 200,
  color = '#ea7a00'
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Wave lines */}
    <path
      d="M0 50 Q25 20, 50 50 T100 50 T150 50 T200 50"
      stroke={color}
      strokeWidth="1"
      fill="none"
      opacity="0.5"
    />
    <path
      d="M0 50 Q25 80, 50 50 T100 50 T150 50 T200 50"
      stroke={color}
      strokeWidth="0.5"
      fill="none"
      opacity="0.3"
    />
    {/* Vertical bars */}
    {[...Array(8)].map((_, i) => {
      const height = 20 + Math.random() * 40;
      return (
        <rect
          key={i}
          x={20 + i * 25}
          y={50 - height / 2}
          width="3"
          height={height}
          fill={color}
          opacity={0.2 + Math.random() * 0.3}
          rx="1"
        />
      );
    })}
  </svg>
);

// Main Decoration Group
export const SystemDecorations: React.FC = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
    {/* Hero - Large hexagon grid top right */}
    <div className="deco-svg hidden lg:block" style={{ top: '5%', right: '3%', width: 300, opacity: 0.4 }}>
      <HexagonGrid size={300} color="rgba(234, 122, 0, 0.12)" />
    </div>
    
    {/* Hero - Progress ring left */}
    <div className="deco-svg hidden lg:block" style={{ top: '20%', left: '2%', width: 150, opacity: 0.5 }}>
      <ProgressRing size={150} color="#ea7a00" />
    </div>
    
    {/* Hero - Data flow bottom */}
    <div className="deco-svg hidden lg:block" style={{ bottom: '15%', right: '8%', width: 200, opacity: 0.4 }}>
      <DataFlow size={200} color="#ea7a00" />
    </div>
    
    {/* Believe section - Crosshair */}
    <div className="deco-svg hidden lg:block" style={{ top: '35%', right: '5%', width: 120, opacity: 0.4 }}>
      <Crosshair size={120} color="#D4A23A" />
    </div>
    
    {/* What we do - Orbital rings */}
    <div className="deco-svg rotate-slow hidden lg:block" style={{ top: '50%', left: '1%', width: 180, opacity: 0.3 }}>
      <OrbitalRings size={180} color="#144ea8" />
    </div>
    
    {/* Services - Matrix dots */}
    <div className="deco-svg hidden lg:block" style={{ top: '65%', right: '3%', width: 150, opacity: 0.4 }}>
      <MatrixDots size={150} color="#ea7a00" />
    </div>
    
    {/* CTA - Corner frames */}
    <div className="deco-svg hidden lg:block" style={{ bottom: '10%', left: '5%', width: 100, opacity: 0.5 }}>
      <CornerFrame size={100} color="#D4A23A" />
    </div>
    <div className="deco-svg hidden lg:block" style={{ bottom: '15%', right: '5%', width: 100, opacity: 0.5, transform: 'rotate(180deg)' }}>
      <CornerFrame size={100} color="#D4A23A" />
    </div>
    
    {/* Waveform at bottom */}
    <div className="deco-svg hidden lg:block" style={{ bottom: '5%', left: '30%', width: 300, opacity: 0.3 }}>
      <Waveform size={300} color="#ea7a00" />
    </div>
  </div>
);

export default SystemDecorations;
