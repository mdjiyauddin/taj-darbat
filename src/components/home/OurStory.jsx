import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import { useCountUp } from '../../hooks/useCountUp';
import * as images from '../../utils/imageUrls';

gsap.registerPlugin(ScrollTrigger);

export default function OurStory() {
  const containerRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);

  // Stats Refs
  const stat1Ref = useRef(null);
  const stat2Ref = useRef(null);
  const stat3Ref = useRef(null);
  const stat4Ref = useRef(null);

  // Count up animation values
  const count1 = useCountUp(15, stat1Ref);
  const count2 = useCountUp(100, stat2Ref);
  const count3 = useCountUp(20, stat3Ref);
  const count4 = useCountUp(6, stat4Ref);

  useEffect(() => {
    const leftEl = leftPanelRef.current;
    const rightEl = rightPanelRef.current;

    if (!leftEl || !rightEl) return;

    // Left Panel Entrance: slide from left (x: -60 -> 0, opacity: 0 -> 1)
    const leftTween = gsap.fromTo(
      leftEl,
      { x: -60, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: leftEl,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Right Panel Entrance: slide from right (x: 60 -> 0, opacity: 0 -> 1)
    const rightTween = gsap.fromTo(
      rightEl,
      { x: 60, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: rightEl,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    return () => {
      leftTween.kill();
      rightTween.kill();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="bg-mahogany noise-overlay py-32 px-6 md:px-12 lg:px-20 overflow-hidden relative z-10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Content Column */}
        <div ref={leftPanelRef} className="w-full">
          <SectionLabel text="OUR STORY" />
          <h2 className="font-royal italic text-section text-ivory leading-tight md:text-section-sm">
            Built From Wood. Built With Love.
          </h2>
          <GoldDivider className="!my-8 !justify-start" />
          
          <div className="space-y-6 font-clean text-base md:text-lg text-cream leading-relaxed select-text">
            <p>
              The origin of Taj Dabar is rooted in a simple but uncompromising vision: to build a dining sanctuary in Azamgarh that defies the standard. Every beam, pillar, and dining booth inside our walls is carved by hand from seasoned walnut timber, bringing the timeless warmth of the forest directly into your evening.
            </p>
            <p>
              Inside, the soft glow of amber lanterns glints off polished wood grains, creating a cozy sanctuary where time slows down. The fragrance of aged basmati and slow-roasted spices cooked in sealed clay pots blends with the faint aroma of seasoned wood, enveloping your senses from the moment you step through our arches.
            </p>
            <p>
              Our philosophy is straightforward. We believe that every family, every couple, and every guest who sits at our walnut tables deserves to be treated like the guest of honor. This is not just a place to eat; it is an environment designed to make your celebrations feel as significant as they truly are.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-gold-true/10">
            {/* Stat 1 */}
            <div ref={stat1Ref} className="md:border-r border-gold-true/25 pr-4">
              <span className="font-royal text-4xl sm:text-5xl font-semibold text-gold-bright block">
                {count1}+
              </span>
              <span className="font-clean text-[10px] text-smoke tracking-widest uppercase mt-1 block">
                Years of Craft
              </span>
            </div>
            {/* Stat 2 */}
            <div ref={stat2Ref} className="md:border-r border-gold-true/25 pr-4">
              <span className="font-royal text-4xl sm:text-5xl font-semibold text-gold-bright block">
                {count2}+
              </span>
              <span className="font-clean text-[10px] text-smoke tracking-widest uppercase mt-1 block">
                Signature Dishes
              </span>
            </div>
            {/* Stat 3 */}
            <div ref={stat3Ref} className="md:border-r border-gold-true/25 pr-4">
              <span className="font-royal text-4xl sm:text-5xl font-semibold text-gold-bright block">
                {count3}+
              </span>
              <span className="font-clean text-[10px] text-smoke tracking-widest uppercase mt-1 block">
                Trained Waitstaff
              </span>
            </div>
            {/* Stat 4 */}
            <div ref={stat4Ref} className="pr-4">
              <span className="font-royal text-4xl sm:text-5xl font-semibold text-gold-bright block">
                {count4}
              </span>
              <span className="font-clean text-[10px] text-smoke tracking-widest uppercase mt-1 block">
                Private Cabins
              </span>
            </div>
          </div>
        </div>

        {/* Right Image Column */}
        <div ref={rightPanelRef} className="w-full flex justify-center lg:justify-end">
          <div className="relative max-w-[500px] w-full">
            {/* Double Border Frame wrapper */}
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.4 }}
              className="image-frame w-full h-[360px] sm:h-[480px] lg:h-[560px] overflow-hidden rounded-sm bg-walnut"
            >
              <img
                src={images.INTERIOR_4}
                alt="Taj Dabar hand-crafted walnut interior"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>

            {/* Corner Ornaments */}
            {/* Top Left */}
            <svg className="absolute -top-10 -left-10 w-5 h-5 text-gold-true/60 pointer-events-none" viewBox="0 0 20 20">
              <path d="M0 20 V0 H20" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            {/* Top Right */}
            <svg className="absolute -top-10 -right-10 w-5 h-5 text-gold-true/60 pointer-events-none" viewBox="0 0 20 20">
              <path d="M20 20 V0 H0" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            {/* Bottom Left */}
            <svg className="absolute -bottom-10 -left-10 w-5 h-5 text-gold-true/60 pointer-events-none" viewBox="0 0 20 20">
              <path d="M0 0 V20 H20" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            {/* Bottom Right */}
            <svg className="absolute -bottom-10 -right-10 w-5 h-5 text-gold-true/60 pointer-events-none" viewBox="0 0 20 20">
              <path d="M20 0 V20 H0" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
}
