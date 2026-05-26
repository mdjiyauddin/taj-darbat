import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GoldDivider from '../ui/GoldDivider';

gsap.registerPlugin(ScrollTrigger);

export default function ServiceExcellence() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const tween = gsap.fromTo(
      el,
      { opacity: 0, scale: 0.95 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    return () => {
      tween.kill();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-obsidian border-y border-gold-true/10 py-24 px-6 md:px-20 text-center relative z-10"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="font-royal italic text-4xl md:text-5xl text-ivory leading-tight select-text">
          Service That Stays With You
        </h2>
        <p className="font-clean text-base md:text-lg text-cream mt-4 select-text">
          Our 20+ trained waitstaff know your comfort before you ask.
        </p>
        
        <GoldDivider className="!my-10" />

        {/* Waiter Icons Row */}
        <div className="flex justify-center items-center gap-6 sm:gap-10 md:gap-14 flex-wrap my-8">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="flex flex-col items-center"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-12 h-12 text-gold-true"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Waiter Body */}
                <circle
                  cx="12"
                  cy="5"
                  r="2.5"
                  fill="#A07820"
                  fillOpacity="0.6"
                  stroke="#C9A84C"
                  strokeWidth="1"
                />
                <path
                  d="M7 10c0-1.5 1.5-2.5 3-2.5h4c1.5 0 3 1 3 2.5v7h-2v-5h-1v7h-2v-7h-1v7H8v-7H7z"
                  fill="#A07820"
                  fillOpacity="0.6"
                  stroke="#C9A84C"
                  strokeWidth="1"
                />
                {/* Arm holding tray */}
                <path
                  d="M16 11h3.5M19.5 9.5v1.5"
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                {/* Tray */}
                <path
                  d="M18 9.5h3"
                  stroke="#C9A84C"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
          ))}
        </div>

        <p className="font-clean text-[10px] md:text-xs text-smoke tracking-[0.25em] uppercase mt-8 select-text">
          20+ Expert Waitstaff  ·  Attentive Table Service  ·  Your Comfort, Our Mission
        </p>
      </div>
    </section>
  );
}
