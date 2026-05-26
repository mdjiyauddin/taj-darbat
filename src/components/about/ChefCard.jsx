import React from 'react';
import * as images from '../../utils/imageUrls';

const signatures = ['Dum Gosht Biryani', 'Mutton Nihari', 'Dal Makhani 24hr'];

export default function ChefCard() {
  return (
    <section className="bg-mahogany py-24 px-8 lg:px-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 max-w-4xl mx-auto bg-walnut border border-gold-true/20 rounded-sm overflow-hidden shadow-card">
        <img
          src={images.CHEF}
          alt="Chef Arjun Shukla, Head Chef at Taj Dabar"
          loading="lazy"
          decoding="async"
          className="w-full h-80 object-cover"
        />
        <div className="p-10 select-text">
          <span className="font-clean text-xs text-gold-deep tracking-[0.3em] uppercase">Head Chef</span>
          <h3 className="font-royal italic text-4xl text-ivory mt-2">Chef Arjun Shukla</h3>
          <p className="font-clean text-sm text-smoke leading-relaxed mt-4">
            Trained in Lucknawi dum cooking under master chefs in Lucknow. Fourteen years across fine-dining kitchens.
            Returned to Azamgarh with one goal — bring Awadhi heritage home without a single compromise on time or spice.
          </p>
          <div className="flex flex-wrap gap-2 mt-6">
            {signatures.map((dish) => (
              <span
                key={dish}
                className="bg-cognac/40 border border-gold-true/30 text-cream text-xs px-4 py-2 rounded-full font-clean"
              >
                {dish}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
