import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import PrimaryButton from '../ui/PrimaryButton';
import DishCard from '../menu/DishCard';
import { dishes } from '../../data/dishes';

const TABS = [
  { id: 'veg-starters', name: 'Veg Starters', categories: ['Veg Starters'] },
  { id: 'non-veg-starters', name: 'Non-Veg Starters', categories: ['Non-Veg Starters'] },
  { id: 'main-course', name: 'Main Course', categories: ['Veg Main', 'Non-Veg Main'] },
  { id: 'biryani', name: 'Biryani', categories: ['Biryani'] },
  { id: 'desserts', name: 'Desserts', categories: ['Desserts'] }
];

export default function MenuPreviewTabs() {
  const [activeTabId, setActiveTabId] = useState('veg-starters');
  const navigate = useNavigate();

  const activeTab = TABS.find((tab) => tab.id === activeTabId);

  // Filter 4 dishes belonging to categories matching active tab
  const filteredDishes = dishes
    .filter((dish) => activeTab.categories.includes(dish.category))
    .slice(0, 4);

  return (
    <section className="bg-mahogany noise-overlay py-32 px-6 md:px-12 lg:px-20 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12 flex flex-col items-center">
          <SectionLabel text="A TASTE OF EVERYTHING" />
          <h2 className="font-royal italic text-section text-ivory leading-tight md:text-section-sm">
            A Preview of Our Offerings
          </h2>
          <GoldDivider className="!my-6" />
        </div>

        {/* Tab Buttons */}
        <div className="flex overflow-x-auto gap-3 justify-start md:justify-center flex-nowrap md:flex-wrap pb-4 mb-12 scrollbar-none">
          {TABS.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className={`font-clean text-xs tracking-widest uppercase px-6 py-3 rounded-full cursor-pointer transition-all duration-300 whitespace-nowrap focus:outline-none ${
                  isActive
                    ? 'bg-gold-true text-obsidian font-semibold shadow-gold'
                    : 'border border-gold-true/30 text-smoke hover:border-gold-true/70'
                }`}
              >
                {tab.name}
              </button>
            );
          })}
        </div>

        {/* Animate Dishes Transition */}
        <div className="min-h-[460px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTabId}
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {filteredDishes.map((dish) => (
                <div key={dish.id} className="h-full">
                  <DishCard dish={dish} />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <PrimaryButton onClick={() => navigate('/menu')}>
            See Full Menu →
          </PrimaryButton>
        </div>

      </div>
    </section>
  );
}
