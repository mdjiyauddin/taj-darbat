import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DishCard from './DishCard';
import ChefSpecialBanner from './ChefSpecialBanner';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import { dishes } from '../../data/dishes';

const CATEGORIES = [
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

export default function MenuGrid({ activeCategory, activeVegFilter }) {
  // Determine which categories we should render based on the tab selection
  const categoriesToRender = activeCategory === 'All'
    ? CATEGORIES
    : [activeCategory];

  return (
    <div className="max-w-7xl mx-auto w-full px-6 select-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeCategory}-${activeVegFilter}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          {categoriesToRender.map((cat) => {
            // Filter dishes belonging to this category & matching Veg/Non-Veg filters
            const catDishes = dishes.filter((dish) => {
              const belongsToCategory = dish.category === cat;
              const matchesVegFilter =
                activeVegFilter === 'all' ||
                (activeVegFilter === 'veg' && dish.isVeg) ||
                (activeVegFilter === 'non-veg' && !dish.isVeg);
              return belongsToCategory && matchesVegFilter;
            });

            // If no dishes match in this category under current filters, skip rendering
            if (catDishes.length === 0) return null;

            return (
              <div key={cat} className="mb-16">
                {/* Category Separator Header */}
                <div className="w-full text-center flex flex-col items-center mb-8">
                  <SectionLabel text={cat} />
                  <GoldDivider className="!my-4" />
                </div>

                {/* Sub-grid of Dish Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {catDishes.map((dish) => (
                    <DishCard key={dish.id} dish={dish} />
                  ))}
                </div>

                {/* Chef Special Banner Insertion between Veg & Non-Veg starters */}
                {cat === 'Veg Starters' &&
                  (activeCategory === 'All' || activeCategory === 'Veg Starters') && (
                    <ChefSpecialBanner />
                  )}
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
