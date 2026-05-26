import React from 'react';
import PrimaryButton from '../ui/PrimaryButton';

/**
 * ChefSpecialBanner Component - Highlights a special premium dish.
 */
export default function ChefSpecialBanner() {
  const handleOrderSpecial = () => {
    const text = encodeURIComponent("Hi! I'd like to order today's Chef's Special: Dum Gosht Biryani (₹680) from Taj Dabar.");
    window.open(`https://wa.me/919999999999?text=${text}`, '_blank');
  };

  return (
    <div className="w-full bg-gradient-to-r from-gold-deep/20 via-gold-true/35 to-gold-deep/20 border border-gold-true/40 rounded-sm p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-gold my-10 select-none">
      {/* Left side */}
      <div>
        <span className="font-clean text-xs text-gold-bright tracking-[0.2em] uppercase block">
          ✦ Chef's Special Today
        </span>
        <h3 className="font-royal italic text-3xl text-ivory mt-2 select-text">
          Dum Gosht Biryani
        </h3>
        <p className="font-clean text-sm text-smoke mt-1 select-text">
          Slow-cooked lamb shank, aged long-grain basmati, layered and sealed under dum for 6 hours.
        </p>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end border-t border-gold-true/10 md:border-t-0 pt-4 md:pt-0">
        <span className="font-royal text-4xl text-gold-bright select-text">
          ₹680
        </span>
        <PrimaryButton onClick={handleOrderSpecial} className="!px-6 !py-3">
          Order Now
        </PrimaryButton>
      </div>
    </div>
  );
}
