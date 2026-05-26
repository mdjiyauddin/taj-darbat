import React from 'react';
import { motion } from 'framer-motion';

const CATEGORIES = [
  'All',
  'Veg Starters',
  'Non-Veg Starters',
  'Veg Main',
  'Non-Veg Main',
  'Biryani',
  'Breads',
  'Desserts',
  'Beverages',
  'Kids Menu'
];

const VEG_OPTIONS = [
  { id: 'all', name: 'All' },
  { id: 'veg', name: 'Veg Only' },
  { id: 'non-veg', name: 'Non-Veg Only' }
];

export default function MenuFilters({
  activeCategory,
  setActiveCategory,
  activeVegFilter,
  setActiveVegFilter
}) {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-center gap-6 w-full max-w-7xl mx-auto select-none">
      
      {/* Category Pills (Left) */}
      <div className="flex overflow-x-auto gap-2.5 w-full lg:w-auto pb-3 lg:pb-0 scrollbar-none snap-x snap-mandatory">
        {CATEGORIES.map((cat) => {
          const isActive = cat === activeCategory;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-5 py-2.5 rounded-full font-clean text-xs uppercase tracking-wider transition-colors duration-300 snap-center whitespace-nowrap focus:outline-none ${
                isActive ? 'text-obsidian font-semibold z-10' : 'text-smoke border border-gold-true/25 hover:border-gold-true/60'
              }`}
            >
              <span>{cat}</span>
              {isActive && (
                <motion.div
                  layoutId="activeMenuCategory"
                  className="absolute inset-0 bg-gold-true rounded-full -z-10"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* 3-State sliding Toggle (Right) */}
      <div className="bg-obsidian border border-gold-true/20 rounded-full p-1.5 flex items-center relative z-10 shadow-gold w-full sm:w-auto justify-between max-w-sm">
        {VEG_OPTIONS.map((opt) => {
          const isActive = opt.id === activeVegFilter;
          return (
            <button
              key={opt.id}
              onClick={() => setActiveVegFilter(opt.id)}
              className={`relative px-5 py-2 rounded-full font-clean text-[10px] md:text-xs uppercase tracking-widest transition-colors duration-300 whitespace-nowrap focus:outline-none flex-1 text-center ${
                isActive ? 'text-obsidian font-semibold' : 'text-smoke hover:text-gold-bright'
              }`}
            >
              <span className="relative z-10">{opt.name}</span>
              {isActive && (
                <motion.div
                  layoutId="activeVegFilter"
                  className="absolute inset-0 bg-gold-true rounded-full z-0"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}
            </button>
          );
        })}
      </div>

    </div>
  );
}
