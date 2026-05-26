import React from 'react';

/**
 * GoldDivider Component - Elegant SVG decorative line.
 * @param {Object} props
 * @param {string} [props.className] - Extra Tailwind classes for margins/positioning.
 */
export default function GoldDivider({ className = 'my-8' }) {
  return (
    <div className={`flex justify-center items-center w-full ${className}`}>
      <svg
        viewBox="0 0 500 24"
        className="w-full max-w-[400px] h-auto text-gold-true"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left line */}
        <line
          x1="0"
          y1="12"
          x2="190"
          y2="12"
          stroke="#C9A84C"
          strokeWidth="0.5"
          strokeOpacity="0.5"
        />
        {/* Left dot */}
        <circle
          cx="205"
          cy="12"
          r="2"
          fill="#C9A84C"
          fillOpacity="0.7"
        />
        {/* Center diamond */}
        <polygon
          points="225,5 250,19 275,5 250,12"
          fill="#C9A84C"
          fillOpacity="0.9"
        />
        {/* Right dot */}
        <circle
          cx="295"
          cy="12"
          r="2"
          fill="#C9A84C"
          fillOpacity="0.7"
        />
        {/* Right line */}
        <line
          x1="310"
          y1="12"
          x2="500"
          y2="12"
          stroke="#C9A84C"
          strokeWidth="0.5"
          strokeOpacity="0.5"
        />
      </svg>
    </div>
  );
}
