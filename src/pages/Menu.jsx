import React, { useState, useEffect } from 'react';
import MenuFilters from '../components/menu/MenuFilters';
import MenuGrid from '../components/menu/MenuGrid';
import GoldDivider from '../components/ui/GoldDivider';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeVegFilter, setActiveVegFilter] = useState('all');

  useEffect(() => {
    document.title = "Taj Dabar — Our Menu";
    const metaDesc = document.querySelector('meta[name="description"]');
    const contentText = "Explore the luxury menu of Taj Dabar in Azamgarh. From authentic Lucknawi Biryani and overnight-cooked Dal Makhani to tandoori kebabs, rich desserts, and mild kids options.";
    
    if (metaDesc) {
      metaDesc.setAttribute("content", contentText);
    }
  }, []);

  return (
    <div className="bg-obsidian min-h-screen text-cream relative z-10 pt-20">
      {/* Page Header */}
      <section className="bg-mahogany py-32 text-center relative overflow-hidden border-b border-gold-true/10">
        {/* Background Noise Texture */}
        <div className="absolute inset-0 noise-overlay opacity-30 pointer-events-none" />
        
        <div className="relative z-10 px-6">
          <h1 className="font-accent text-5xl md:text-6xl text-gold-true tracking-widest select-text">
            OUR MENU
          </h1>
          <p className="font-royal italic text-xl md:text-2xl text-cream mt-4 select-text">
            Awadhi refinement and slow tandoor craft, served in pure walnut timber comfort.
          </p>
          <GoldDivider className="!mt-8" />
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <div className="sticky top-[72px] z-40 bg-walnut/95 backdrop-blur-nav border-b border-gold-true/15 py-4 px-6 md:px-12 shadow-gold transition-all duration-300">
        <MenuFilters
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          activeVegFilter={activeVegFilter}
          setActiveVegFilter={setActiveVegFilter}
        />
      </div>

      {/* Menu Grid Section */}
      <section className="py-16 md:py-24">
        <MenuGrid
          activeCategory={activeCategory}
          activeVegFilter={activeVegFilter}
        />
      </section>
    </div>
  );
}
