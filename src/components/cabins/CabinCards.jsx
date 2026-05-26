import React from 'react';
import { motion } from 'framer-motion';
import { Users, Check } from 'lucide-react';
import GhostButton from '../ui/GhostButton';
import { cabins } from '../../data/cabins';
import { useCabinStore } from '../../store/cabinStore';

export default function CabinCards() {
  const selectedCabinId = useCabinStore((s) => s.selectedCabinId);
  const setSelectedCabin = useCabinStore((s) => s.setSelectedCabin);

  const select = (cabin) => {
    setSelectedCabin(cabin.id, cabin.name);
    document.getElementById('cabin-booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
      {cabins.map((cabin, index) => {
        const isSelected = selectedCabinId === cabin.id;
        return (
          <motion.div
            key={cabin.id}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className={`relative bg-walnut border rounded-sm overflow-hidden shadow-card transition-all duration-300 group ${
              isSelected
                ? 'border-gold-bright/70 shadow-gold-glow'
                : 'border-gold-true/20 hover:border-gold-true/50 hover:shadow-gold-hover'
            }`}
          >
            {isSelected && (
              <span className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-gold-true text-obsidian flex items-center justify-center">
                <Check className="w-4 h-4" strokeWidth={3} />
              </span>
            )}
            <div className="h-52 overflow-hidden">
              <img
                src={cabin.image}
                alt={cabin.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <span className="font-clean text-xs text-gold-deep tracking-[0.3em] uppercase">
                Cabin 0{index + 1}
              </span>
              <h3 className="font-royal italic text-2xl text-ivory mt-1">{cabin.name}</h3>
              <p className="font-clean text-sm text-smoke leading-relaxed mt-2">{cabin.description}</p>
              <div className="flex items-center gap-2 mt-3 text-smoke">
                <Users className="w-4 h-4 text-gold-true/80" />
                <span className="font-clean text-xs uppercase tracking-wider">Seats 2–{cabin.capacity} Guests</span>
              </div>
              <GhostButton className="w-full mt-4 !px-4 !py-3" onClick={() => select(cabin)}>
                Select This Cabin →
              </GhostButton>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
