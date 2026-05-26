import React from 'react';
import { motion } from 'framer-motion';

const CATEGORIES = [
  'All',
  'Food',
  'Interiors',
  'Private Cabins',
  'Family Moments'
];

export default function GalleryFilter({ activeCategory, setActiveCategory }) {
  return (
    <div className="flex overflow-x-auto gap-3 justify-start md:justify-center flex-nowrap pb-4 select-none scrollbar-none snap-x snap-mandatory">
      {CATEGORIES.map((cat) => {
        const isActive = cat === activeCategory;
        return (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`relative px-6 py-3 rounded-full font-clean text-xs uppercase tracking-widest transition-colors duration-300 snap-center whitespace-nowrap focus:outline-none ${
              isActive
                ? 'text-obsidian font-semibold z-10'
                : 'text-smoke border border-gold-true/25 hover:border-gold-true/60 hover:text-gold-bright'
            }`}
          >
            <span className="relative z-10">{cat}</span>
            {isActive && (
              <motion.div
                layoutId="activeGalleryCategory"
                className="absolute inset-0 bg-gold-true rounded-full -z-10"
                transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
