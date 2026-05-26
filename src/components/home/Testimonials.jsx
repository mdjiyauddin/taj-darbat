import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import { testimonials } from '../../data/testimonials';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [slidesToShow, setSlidesToShow] = useState(3);
  const timerRef = useRef(null);

  // Responsive slides calculation
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSlidesToShow(3);
      } else if (window.innerWidth >= 768) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalSlides = testimonials.length;
  const maxIndex = Math.max(0, totalSlides - slidesToShow);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  // Auto-advance loop
  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, slidesToShow, maxIndex]);

  return (
    <section className="bg-obsidian noise-overlay py-32 px-6 md:px-12 lg:px-20 relative z-10 select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <SectionLabel text="WHAT OUR GUESTS SAY" />
          <h2 className="font-royal italic text-section text-ivory leading-tight md:text-section-sm">
            Kind Words From Table No. 5
          </h2>
          
          {/* Row of 5 stars */}
          <div className="flex gap-1 my-4">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                viewBox="0 0 24 24"
                className="w-5 h-5 fill-gold-true text-gold-true"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>

          <GoldDivider className="!my-4" />
        </div>

        {/* Carousel Container */}
        <div
          className="relative overflow-hidden w-full pb-8"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Sliding Track */}
          <motion.div
            className="flex gap-6 w-full"
            animate={{
              x: `calc(-${currentIndex * (100 / slidesToShow)}% - ${currentIndex * (24 * (slidesToShow - 1) / slidesToShow)}px)`
            }}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          >
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="flex-shrink-0 bg-walnut border border-gold-true/20 rounded-sm p-8 md:p-10 relative overflow-hidden shadow-card flex flex-col justify-between h-[340px]"
                style={{
                  width: `calc(${100 / slidesToShow}% - ${(24 * (slidesToShow - 1)) / slidesToShow}px)`
                }}
              >
                {/* Large Opening Quote Icon */}
                <div className="absolute top-4 left-6 font-accent text-8xl text-gold-deep/15 leading-none select-none pointer-events-none">
                  “
                </div>

                {/* Review Text */}
                <p className="font-royal italic text-lg md:text-xl text-cream leading-relaxed relative z-10 select-text">
                  {t.quote}
                </p>

                {/* Author Info */}
                <div className="relative z-10 border-t border-gold-true/10 pt-4 mt-4">
                  <h4 className="font-clean text-xs md:text-sm text-gold-true tracking-widest uppercase select-text">
                    {t.name}
                  </h4>
                  <p className="font-clean text-[10px] md:text-xs text-smoke mt-1 select-text">
                    {t.detail}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Carousel Dot Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {[...Array(maxIndex + 1)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className="h-1.5 focus:outline-none"
              aria-label={`Go to slide page ${index + 1}`}
            >
              <span
                className={`block h-full rounded-full transition-all duration-300 ${
                  currentIndex === index ? 'bg-gold-true w-6' : 'bg-smoke/40 w-2'
                }`}
              />
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
