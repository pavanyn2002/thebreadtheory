
import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "w-24 h-24" }) => {
  return (
    <svg 
      viewBox="0 0 500 500" 
      className={className} 
      xmlns="http://www.w3.org/2000/svg"
      aria-label="The Bread Theory Logo"
    >
      {/* Background Circle */}
      <circle cx="250" cy="250" r="240" fill="#1A1815" />
      
      {/* "THE" - Aligned with the scaled group */}
      <text 
        x="55" 
        y="185" 
        fontSize="34" 
        fontWeight="900" 
        fill="#C59D5F" 
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="1"
      >
        THE
      </text>

      {/* Main "BREAD" Group - Scaled down to prevent clipping */}
      <g transform="translate(45, 200) scale(0.92)">
        
        {/* B - Artisan Loaf Shape */}
        <path 
          d="M 15,0 L 55,0 C 85,0 98,18 98,45 C 98,62 88,75 75,80 C 88,85 98,98 98,122 C 98,150 82,160 55,160 L 15,160 C 5,160 0,150 0,135 L 0,25 C 0,10 5,0 15,0 Z" 
          fill="#C59D5F" 
        />
        {/* B - Internal Scoring Marks */}
        <g stroke="#1A1815" strokeWidth="6" strokeLinecap="round">
          <line x1="22" y1="42" x2="48" y2="18" />
          <line x1="22" y1="75" x2="48" y2="51" />
          <line x1="22" y1="108" x2="48" y2="84" />
          <line x1="22" y1="141" x2="48" y2="117" />
        </g>

        {/* R - Blocky Artisan */}
        <path 
          d="M 108,0 L 158,0 C 183,0 193,15 193,45 C 193,70 183,85 158,85 L 143,85 L 143,160 L 108,160 L 108,0 M 143,28 L 143,60 L 158,60 C 168,60 173,55 173,45 C 173,35 168,28 158,28 Z" 
          fill="#C59D5F" 
        />
        <path d="M 158,85 L 198,160 L 161,160 L 131,85" fill="#C59D5F" />

        {/* E - Precision Block */}
        <path 
          d="M 205,0 L 265,0 L 265,30 L 240,30 L 240,65 L 260,65 L 260,95 L 240,95 L 240,130 L 265,130 L 265,160 L 205,160 Z" 
          fill="#C59D5F" 
        />

        {/* A - Geometric with custom crossbar */}
        <path d="M 275,160 L 310,0 L 340,0 L 375,160 L 340,160 L 333,125 L 317,125 L 310,160 Z M 327,95 L 317,40 L 307,95 Z" fill="#C59D5F" />
        <rect x="309" y="95" width="32" height="15" fill="#C59D5F" />
        <line x1="300" y1="102" x2="350" y2="102" stroke="#1A1815" strokeWidth="8" strokeLinecap="round" />

        {/* D - Sliced Loaf Shape (Refined to be fully enclosed and rounded) */}
        <path 
          d="M 395,0 L 430,0 C 475,0 495,35 495,80 C 495,125 475,160 430,160 L 395,160 C 382,160 375,145 375,125 V 35 C 375,15 382,0 395,0 Z" 
          fill="#C59D5F" 
        />
        {/* D - Internal Grill Marks - Centered */}
        <g stroke="#1A1815" strokeWidth="6" strokeLinecap="round">
          <line x1="410" y1="40" x2="455" y2="40" />
          <line x1="410" y1="67" x2="460" y2="67" />
          <line x1="410" y1="94" x2="460" y2="94" />
          <line x1="410" y1="121" x2="455" y2="121" />
        </g>
      </g>

      {/* "THEORY" - Bottom Text */}
      <text 
        x="250" 
        y="415" 
        fontSize="44" 
        fontWeight="800" 
        fill="#C59D5F" 
        fontFamily="system-ui, -apple-system, sans-serif" 
        textAnchor="middle" 
        letterSpacing="8"
      >
        THEORY
      </text>
    </svg>
  );
};

export default Logo;
