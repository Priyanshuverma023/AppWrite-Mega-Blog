import React from 'react';

function Logo({
  width = '120px',
  height = 'auto',
  variant = 'wordmark',
  className = '',
  ariaLabel = 'MegaBlog Logo',
}) {
  // Beautiful gradient icon
  const icon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 56 56"
      width="56"
      height="56"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: '#764ba2', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#f093fb', stopOpacity: 1 }} />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Background circle with gradient */}
      <circle cx="28" cy="28" r="26" fill="url(#logoGradient)" filter="url(#glow)" />
      
      {/* Pen/Pencil icon representing blogging */}
      <g transform="translate(16, 14)">
        {/* Pen body */}
        <path
          d="M 20 2 L 4 18 L 2 22 L 6 20 L 22 4 L 20 2 Z"
          fill="#ffffff"
          opacity="0.95"
        />
        {/* Pen tip */}
        <path
          d="M 2 22 L 4 18 L 6 20 L 2 22 Z"
          fill="#ffffff"
          opacity="0.7"
        />
        {/* Pen detail line */}
        <line
          x1="8"
          y1="16"
          x2="18"
          y2="6"
          stroke="#ffffff"
          strokeWidth="1.5"
          opacity="0.5"
        />
      </g>

      {/* Outer ring */}
      <circle 
        cx="28" 
        cy="28" 
        r="26" 
        fill="none" 
        stroke="rgba(255,255,255,0.2)" 
        strokeWidth="1"
      />
    </svg>
  );

  // Wordmark version with icon and text
  const wordmark = (
    <div className="inline-flex items-center gap-3">
      {icon}
      <div className="flex flex-col leading-tight">
        <span 
          className="font-black text-2xl tracking-tight"
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          MegaBlog
        </span>
        <span className="text-xs font-medium text-gray-500 tracking-wide">
          Share Your Story
        </span>
      </div>
    </div>
  );

  // Mark version (icon only)
  const mark = <div>{icon}</div>;

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      style={{ width, height }}
      className={`inline-block ${className}`}
    >
      {variant === 'mark' ? mark : wordmark}
    </div>
  );
}

export default Logo;