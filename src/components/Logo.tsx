
import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const Logo = ({ className = "", size = 'md' }: LogoProps) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E40AF" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#0891B2" />
          </linearGradient>
          <radialGradient id="glowGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#1E40AF" stopOpacity="0.2" />
          </radialGradient>
        </defs>
        
        {/* Outer glow effect */}
        <circle cx="50" cy="50" r="48" fill="url(#glowGradient)" opacity="0.3" />
        
        {/* Main shield body */}
        <path
          d="M50 8 L78 18 L78 45 C78 62 65 75 50 82 C35 75 22 62 22 45 L22 18 Z"
          fill="url(#shieldGradient)"
          stroke="#1E40AF"
          strokeWidth="1"
        />
        
        {/* Network connection lines radiating from center */}
        <g stroke="#06B6D4" strokeWidth="1.5" opacity="0.7">
          <line x1="50" y1="45" x2="35" y2="30" />
          <line x1="50" y1="45" x2="65" y2="30" />
          <line x1="50" y1="45" x2="30" y2="50" />
          <line x1="50" y1="45" x2="70" y2="50" />
          <line x1="50" y1="45" x2="35" y2="65" />
          <line x1="50" y1="45" x2="65" y2="65" />
        </g>
        
        {/* Network nodes */}
        <circle cx="35" cy="30" r="3" fill="url(#accentGradient)" />
        <circle cx="65" cy="30" r="3" fill="url(#accentGradient)" />
        <circle cx="30" cy="50" r="2.5" fill="url(#accentGradient)" />
        <circle cx="70" cy="50" r="2.5" fill="url(#accentGradient)" />
        <circle cx="35" cy="65" r="2.5" fill="url(#accentGradient)" />
        <circle cx="65" cy="65" r="2.5" fill="url(#accentGradient)" />
        
        {/* Central security hub */}
        <circle cx="50" cy="45" r="8" fill="white" fillOpacity="0.9" />
        <circle cx="50" cy="45" r="6" fill="url(#accentGradient)" />
        
        {/* Lock symbol in center */}
        <g fill="white">
          <rect x="47" y="43" width="6" height="4" rx="0.5" />
          <path d="M48 43 C48 41.5 48.9 40.5 50 40.5 C51.1 40.5 52 41.5 52 43" 
                stroke="white" strokeWidth="1" fill="none" />
        </g>
        
        {/* Digital circuit pattern on shield */}
        <g stroke="white" strokeWidth="0.8" opacity="0.4" fill="none">
          <path d="M30 25 L35 25 L35 30" />
          <path d="M65 25 L70 25 L70 30" />
          <path d="M25 55 L30 55 L30 60" />
          <path d="M70 55 L75 55 L75 60" />
          <rect x="32" y="23" width="2" height="2" fill="white" opacity="0.6" />
          <rect x="66" y="23" width="2" height="2" fill="white" opacity="0.6" />
          <rect x="27" y="58" width="2" height="2" fill="white" opacity="0.6" />
          <rect x="71" y="58" width="2" height="2" fill="white" opacity="0.6" />
        </g>
        
        {/* Subtle inner shield outline */}
        <path
          d="M50 15 L72 23 L72 43 C72 57 62 67 50 73 C38 67 28 57 28 43 L28 23 Z"
          fill="none"
          stroke="white"
          strokeWidth="0.5"
          opacity="0.3"
        />
        
        {/* Security scanning lines */}
        <g stroke="url(#accentGradient)" strokeWidth="1" opacity="0.5">
          <line x1="40" y1="25" x2="60" y2="25" strokeDasharray="2,2" />
          <line x1="38" y1="35" x2="62" y2="35" strokeDasharray="2,2" />
          <line x1="40" y1="55" x2="60" y2="55" strokeDasharray="2,2" />
        </g>
      </svg>
    </div>
  );
};

export default Logo;
