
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
        {/* Background circle with gradient */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1E40AF" />
          </linearGradient>
          <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F3F4F6" />
          </linearGradient>
        </defs>
        
        {/* Outer circle */}
        <circle cx="50" cy="50" r="48" fill="url(#logoGradient)" />
        
        {/* Circuit pattern background */}
        <g opacity="0.3">
          <line x1="15" y1="25" x2="35" y2="25" stroke="white" strokeWidth="1" />
          <line x1="65" y1="25" x2="85" y2="25" stroke="white" strokeWidth="1" />
          <line x1="15" y1="75" x2="35" y2="75" stroke="white" strokeWidth="1" />
          <line x1="65" y1="75" x2="85" y2="75" stroke="white" strokeWidth="1" />
          <circle cx="20" cy="25" r="2" fill="white" />
          <circle cx="80" cy="25" r="2" fill="white" />
          <circle cx="20" cy="75" r="2" fill="white" />
          <circle cx="80" cy="75" r="2" fill="white" />
        </g>
        
        {/* Main shield shape */}
        <path
          d="M50 15 L65 22 L65 45 C65 55 57.5 62 50 65 C42.5 62 35 55 35 45 L35 22 Z"
          fill="url(#shieldGradient)"
          stroke="#1E40AF"
          strokeWidth="1"
        />
        
        {/* Inner security elements */}
        <g>
          {/* Central monitoring dot */}
          <circle cx="50" cy="40" r="3" fill="#3B82F6" />
          
          {/* Network connections */}
          <line x1="50" y1="40" x2="42" y2="32" stroke="#3B82F6" strokeWidth="1.5" />
          <line x1="50" y1="40" x2="58" y2="32" stroke="#3B82F6" strokeWidth="1.5" />
          <line x1="50" y1="40" x2="42" y2="48" stroke="#3B82F6" strokeWidth="1.5" />
          <line x1="50" y1="40" x2="58" y2="48" stroke="#3B82F6" strokeWidth="1.5" />
          
          {/* Network nodes */}
          <circle cx="42" cy="32" r="1.5" fill="#1E40AF" />
          <circle cx="58" cy="32" r="1.5" fill="#1E40AF" />
          <circle cx="42" cy="48" r="1.5" fill="#1E40AF" />
          <circle cx="58" cy="48" r="1.5" fill="#1E40AF" />
          
          {/* Security lock element */}
          <rect x="47" y="50" width="6" height="5" rx="1" fill="#1E40AF" />
          <path d="M48 50 C48 48 49 47 50 47 C51 47 52 48 52 50" stroke="#1E40AF" strokeWidth="1" fill="none" />
        </g>
        
        {/* Monitoring waves */}
        <g opacity="0.6">
          <path d="M25 50 Q35 45 45 50" stroke="white" strokeWidth="1" fill="none" />
          <path d="M55 50 Q65 45 75 50" stroke="white" strokeWidth="1" fill="none" />
        </g>
      </svg>
    </div>
  );
};

export default Logo;
