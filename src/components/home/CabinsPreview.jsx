import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users } from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import PrimaryButton from '../ui/PrimaryButton';
import GhostButton from '../ui/GhostButton';
import { cabins } from '../../data/cabins';
import { useCabinStore } from '../../store/cabinStore';

gsap.registerPlugin(ScrollTrigger);

export default function CabinsPreview() {
  const navigate = useNavigate();
  const setSelectedCabin = useCabinStore((state) => state.setSelectedCabin);
  
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const headerEl = headerRef.current;
    const gridEl = gridRef.current;

    if (!headerEl || !gridEl) return;

    // Fade in header
    const headerTween = gsap.fromTo(
      headerEl,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: headerEl,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Stagger cards in
    const cards = gridEl.children;
    const cardsTween = gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: gridEl,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    return () => {
      headerTween.kill();
      cardsTween.kill();
      ScrollTrigger.refresh();
    };
  }, []);

  const handleBookCabin = (id, name) => {
    setSelectedCabin(id, name);
    navigate('/cabins');
  };

  return (
    <section className="bg-mahogany noise-overlay py-32 px-6 md:px-12 lg:px-20 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16 flex flex-col items-center">
          <SectionLabel text="PRIVATE WOODEN CABINS" />
          <h2 className="font-royal italic text-section text-ivory leading-tight md:text-section-sm">
            Your Own Corner of the World
          </h2>
          <p className="font-clean text-base md:text-lg text-smoke mt-4 max-w-lg select-text">
            6 handcrafted wooden cabins — intimate, warm, entirely yours for the evening.
          </p>
          <GoldDivider className="!my-6" />
        </div>

        {/* Cabins Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {cabins.map((cabin, index) => (
            <motion.div
              key={cabin.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="group bg-walnut border border-gold-true/20 rounded-sm overflow-hidden shadow-card hover:border-gold-true/50 hover:shadow-gold-hover transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image */}
              <div className="h-52 w-full overflow-hidden bg-obsidian relative">
                <img
                  src={cabin.image}
                  alt={cabin.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-clean text-[10px] text-gold-deep tracking-[0.3em] uppercase block">
                    CABIN 0{index + 1}
                  </span>
                  <h4 className="font-royal italic text-2xl text-ivory mt-1 select-text">
                    {cabin.name}
                  </h4>
                  <p className="font-clean text-sm text-smoke leading-relaxed mt-2 select-text">
                    {cabin.description}
                  </p>
                  
                  {/* Capacity Row */}
                  <div className="flex items-center gap-2 mt-4 text-smoke">
                    <Users className="w-4 h-4 text-gold-true/85" />
                    <span className="font-clean text-xs uppercase tracking-wider select-text">
                      Seats 2–{cabin.capacity} Guests
                    </span>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-6">
                  <GhostButton
                    onClick={() => handleBookCabin(cabin.id, cabin.name)}
                    className="w-full"
                  >
                    Book This Cabin →
                  </GhostButton>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <PrimaryButton onClick={() => navigate('/cabins')}>
            View All Cabins & Book
          </PrimaryButton>
        </div>

      </div>
    </section>
  );
}
