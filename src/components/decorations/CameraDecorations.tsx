/* ========================================
   CAMERA DECORATIONS COMPONENT
   
   White outline camera SVGs for decorative use
   throughout the site. Inspired by Darkroom's
   floating decorative elements.
   ======================================== */

import React from 'react';

interface CameraSVGProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'light' | 'dark' | 'blue' | 'orange' | 'gold';
}

const sizeMap = {
  sm: 40,
  md: 80,
  lg: 160,
  xl: 240,
};

const strokeColorMap = {
  light: 'rgba(255, 255, 255, 0.5)',
  dark: 'rgba(26, 26, 26, 0.15)',
  blue: 'rgba(20, 78, 168, 0.2)',
  orange: 'rgba(234, 122, 0, 0.25)',
  gold: 'rgba(212, 162, 58, 0.3)',
};

// Classic Camera Outline SVG
export const CameraClassic: React.FC<CameraSVGProps> = ({ 
  className = '', 
  size = 'md',
  variant = 'dark'
}) => {
  const pixelSize = sizeMap[size];
  const strokeColor = strokeColorMap[variant];
  
  return (
    <svg
      width={pixelSize}
      height={pixelSize}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Camera body */}
      <rect
        x="10"
        y="25"
        width="80"
        height="55"
        rx="8"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Lens outer ring */}
      <circle
        cx="50"
        cy="52.5"
        r="20"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Lens inner ring */}
      <circle
        cx="50"
        cy="52.5"
        r="14"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Lens center */}
      <circle
        cx="50"
        cy="52.5"
        r="6"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Flash/viewfinder */}
      <rect
        x="35"
        y="15"
        width="30"
        height="10"
        rx="2"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Shutter button */}
      <circle
        cx="78"
        cy="32"
        r="4"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Small indicator */}
      <circle
        cx="20"
        cy="32"
        r="2"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
    </svg>
  );
};

// Vintage Camera SVG
export const CameraVintage: React.FC<CameraSVGProps> = ({ 
  className = '', 
  size = 'md',
  variant = 'dark'
}) => {
  const pixelSize = sizeMap[size];
  const strokeColor = strokeColorMap[variant];
  
  return (
    <svg
      width={pixelSize}
      height={pixelSize}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Main body */}
      <rect
        x="15"
        y="30"
        width="70"
        height="50"
        rx="4"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Top plate */}
      <rect
        x="15"
        y="22"
        width="70"
        height="12"
        rx="2"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Large lens */}
      <circle
        cx="50"
        cy="55"
        r="18"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Lens detail */}
      <circle
        cx="50"
        cy="55"
        r="12"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Lens glass */}
      <circle
        cx="50"
        cy="55"
        r="6"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Viewfinder */}
      <rect
        x="65"
        y="26"
        width="15"
        height="8"
        rx="1"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Shutter */}
      <circle
        cx="75"
        cy="28"
        r="3"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Rewind knob */}
      <rect
        x="22"
        y="16"
        width="10"
        height="8"
        rx="1"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Film advance */}
      <rect
        x="40"
        y="18"
        width="15"
        height="6"
        rx="1"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
    </svg>
  );
};

// Minimal Camera SVG
export const CameraMinimal: React.FC<CameraSVGProps> = ({ 
  className = '', 
  size = 'md',
  variant = 'dark'
}) => {
  const pixelSize = sizeMap[size];
  const strokeColor = strokeColorMap[variant];
  
  return (
    <svg
      width={pixelSize}
      height={pixelSize}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Simple body */}
      <rect
        x="15"
        y="30"
        width="70"
        height="45"
        rx="6"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Large lens */}
      <circle
        cx="50"
        cy="52.5"
        r="18"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Inner lens */}
      <circle
        cx="50"
        cy="52.5"
        r="10"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Flash bump */}
      <path
        d="M35 30V22C35 20.8954 35.8954 20 37 20H63C64.1046 20 65 20.8954 65 22V30"
        stroke={strokeColor}
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
};

// Polaroid-style Camera SVG
export const CameraPolaroid: React.FC<CameraSVGProps> = ({ 
  className = '', 
  size = 'md',
  variant = 'dark'
}) => {
  const pixelSize = sizeMap[size];
  const strokeColor = strokeColorMap[variant];
  
  return (
    <svg
      width={pixelSize}
      height={pixelSize}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Main body - square */}
      <rect
        x="15"
        y="20"
        width="70"
        height="60"
        rx="4"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Lens housing */}
      <circle
        cx="50"
        cy="50"
        r="22"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Lens */}
      <circle
        cx="50"
        cy="50"
        r="14"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Lens center */}
      <circle
        cx="50"
        cy="50"
        r="6"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Flash */}
      <rect
        x="65"
        y="28"
        width="14"
        height="10"
        rx="2"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Rainbow stripe area */}
      <rect
        x="15"
        y="72"
        width="70"
        height="8"
        rx="2"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Viewfinder */}
      <circle
        cx="25"
        cy="33"
        r="4"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
    </svg>
  );
};

// Decorative Camera Group Component
interface CameraDecorationGroupProps {
  className?: string;
}

export const CameraDecorationGroup: React.FC<CameraDecorationGroupProps> = ({ 
  className = '' 
}) => {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      {/* Hero - Large camera top right */}
      <div className="deco-camera deco-camera--lg camera-float-slow" style={{ top: '8%', right: '5%' }}>
        <CameraClassic size="lg" variant="blue" />
      </div>
      
      {/* Hero - Medium camera bottom left */}
      <div className="deco-camera deco-camera--md camera-drift" style={{ bottom: '15%', left: '3%' }}>
        <CameraVintage size="md" variant="orange" />
      </div>
      
      {/* Features - Small camera */}
      <div className="deco-camera deco-camera--sm camera-float-medium" style={{ top: '30%', right: '8%' }}>
        <CameraMinimal size="sm" variant="gold" />
      </div>
      
      {/* Services - Medium camera background */}
      <div className="deco-camera deco-camera--md camera-float-slow" style={{ top: '55%', left: '2%' }}>
        <CameraPolaroid size="md" variant="blue" />
      </div>
      
      {/* CTA - Large camera background */}
      <div className="deco-camera deco-camera--lg camera-drift" style={{ bottom: '10%', right: '3%' }}>
        <CameraVintage size="lg" variant="orange" />
      </div>
    </div>
  );
};

export default CameraDecorationGroup;
