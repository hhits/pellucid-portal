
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
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#0891B2" />
          </linearGradient>
        </defs>
        
        {/* Modern geometric shield */}
        <path
          d="M50 10 L75 20 L75 45 C75 60 62.5 70 50 75 C37.5 70 25 60 25 45 L25 20 Z"
          fill="url(#logoGradient)"
          stroke="none"
        />
        
        {/* Inner geometric pattern */}
        <g>
          {/* Central hexagon */}
          <path
            d="M50 25 L60 30 L60 40 L50 45 L40 40 L40 30 Z"
            fill="white"
            fillOpacity="0.9"
          />
          
          {/* Network nodes */}
          <circle cx="35" cy="35" r="2.5" fill="url(#accentGradient)" />
          <circle cx="65" cy="35" r="2.5" fill="url(#accentGradient)" />
          <circle cx="35" cy="55" r="2.5" fill="url(#accentGradient)" />
          <circle cx="65" cy="55" r="2.5" fill="url(#accentGradient)" />
          
          {/* Connection lines */}
          <line x1="37.5" y1="35" x2="42" y2="32" stroke="white" strokeWidth="1.5" strokeOpacity="0.8" />
          <line x1="62.5" y1="35" x2="58" y2="32" stroke="white" strokeWidth="1.5" strokeOpacity="0.8" />
          <line x1="37.5" y1="55" x2="42" y2="42" stroke="white" strokeWidth="1.5" strokeOpacity="0.8" />
          <line x1="62.5" y1="55" x2="58" y2="42" stroke="white" strokeWidth="1.5" strokeOpacity="0.8" />
          
          {/* Central monitoring dot */}
          <circle cx="50" cy="37.5" r="3" fill="url(#accentGradient)" />
          
          {/* Security lock at bottom */}
          <rect x="46" y="52" width="8" height="6" rx="1" fill="white" fillOpacity="0.9" />
          <path d="M47 52 C47 49.5 48.3 48 50 48 C51.7 48 53 49.5 53 52" stroke="white" strokeWidth="1.5" fill="none" strokeOpacity="0.9" />
        </g>
        
        {/* Subtle outer glow effect */}
        <circle cx="50" cy="50" r="45" fill="none" stroke="url(#logoGradient)" strokeWidth="0.5" strokeOpacity="0.3" />
      </svg>
    </div>
  );
};

export default Logo;
