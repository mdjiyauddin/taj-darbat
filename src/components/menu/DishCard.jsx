import React from 'react';
import { motion } from 'framer-motion';
import GhostButton from '../ui/GhostButton';

/**
 * DishCard Component - Visual display card for food items.
 * @param {Object} props
 * @param {Object} props.dish - The dish object details.
 * @param {Function} [props.onOrder] - Callback when order button is clicked.
 */
export default function DishCard({ dish, onOrder }) {
  const { name, isVeg, price, description, image } = dish;

  const handleOrder = (e) => {
    e.stopPropagation();
    if (onOrder) {
      onOrder(dish);
    } else {
      // Default behavior: Redirect to WhatsApp with dish name
      const text = encodeURIComponent(`Hi! I want to order "${name}" from Taj Dabar.`);
      window.open(`https://wa.me/919999999999?text=${text}`, '_blank');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="group bg-walnut border border-gold-true/20 rounded-sm overflow-hidden shadow-card hover:border-gold-true/60 hover:shadow-gold-hover transition-all duration-300 cursor-pointer flex flex-col h-full"
    >
      {/* Image Wrapper */}
      <div className="h-64 overflow-hidden relative bg-obsidian">
        <img
          src={image}
          alt={name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Veg/Non-Veg Badge */}
          <div className="flex items-center">
            {isVeg ? (
              <span className="inline-flex items-center gap-1.5 text-[10px] font-clean font-semibold tracking-widest uppercase px-3 py-1 rounded-full bg-veg/15 border border-veg/40 text-veg">
                <span className="w-1.5 h-1.5 rounded-full bg-veg" />
                Veg
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[10px] font-clean font-semibold tracking-widest uppercase px-3 py-1 rounded-full bg-nonveg/15 border border-nonveg/40 text-nonveg">
                <span className="w-1.5 h-1.5 rounded-full bg-nonveg" />
                Non-Veg
              </span>
            )}
          </div>

          {/* Dish Title */}
          <h4 className="font-royal text-xl font-semibold text-ivory mt-3 select-text">
            {name}
          </h4>

          {/* Description */}
          <p className="font-clean text-sm text-smoke leading-relaxed mt-2 line-clamp-2 select-text">
            {description}
          </p>
        </div>

        {/* Bottom Row */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gold-true/10">
          <span className="font-royal text-xl font-semibold text-gold-true select-text">
            ₹{price}
          </span>
          <GhostButton
            onClick={handleOrder}
            className="!px-5 !py-2.5 !text-[10px] !tracking-[0.1em]"
          >
            Order
          </GhostButton>
        </div>
      </div>
    </motion.div>
  );
}
