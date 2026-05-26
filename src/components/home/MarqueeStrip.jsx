import React from 'react';

/**
 * MarqueeStrip Component - Continuous horizontal scrolling text banner.
 */
export default function MarqueeStrip() {
  const words = [
    'Fine Dining',
    'Wooden Interiors',
    'Veg & Non-Veg',
    'Private Cabins',
    'Family Dining',
    'Kids Play Zone',
    '20+ Waitstaff',
    'Azamgarh\'s Pride',
    'Book Your Cabin Today'
  ];

  // Join the array with the bullet star separator
  const textContent = words.map((w) => `✦ ${w.toUpperCase()}   `).join(' ');

  return (
    <div className="bg-mahogany py-4 overflow-hidden border-y border-gold-true/10 relative z-10 select-none">
      <div className="flex w-[200%] animate-marquee">
        <div className="w-1/2 flex justify-around font-clean text-xs text-gold-deep tracking-[0.25em] uppercase whitespace-nowrap">
          <span>{textContent}</span>
        </div>
        <div className="w-1/2 flex justify-around font-clean text-xs text-gold-deep tracking-[0.25em] uppercase whitespace-nowrap">
          <span>{textContent}</span>
        </div>
      </div>
    </div>
  );
}
