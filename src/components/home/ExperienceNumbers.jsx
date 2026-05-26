import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCountUp } from '../../hooks/useCountUp';
import * as images from '../../utils/imageUrls';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceNumbers() {
  const sectionRef = useRef(null);

  // Stats element observers
  const s1Ref = useRef(null);
  const s2Ref = useRef(null);
  const s3Ref = useRef(null);
  const s4Ref = useRef(null);

  const num1 = useCountUp(20, s1Ref);
  const num2 = useCountUp(100, s2Ref);
  const num3 = useCountUp(6, s3Ref);
  const num4 = useCountUp(1, s4Ref);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    // Scale and fade-in section
    const tween = gsap.fromTo(
      el,
      { scale: 0.96, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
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
      className="relative py-28 overflow-hidden z-10 bg-obsidian"
    >
      {/* Background Image with Dark Tint Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={images.HERO_2}
          alt="Taj Dabar dining room background"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-obsidian/85 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 lg:gap-y-0">
          
          {/* Stat 1 */}
          <div ref={s1Ref} className="text-center px-4 border-r border-gold-true/0 lg:border-r lg:border-gold-true/20">
            <span className="font-accent text-5xl md:text-7xl text-gold-bright block select-text">
              {num1}+
            </span>
            <span className="font-clean text-[10px] md:text-xs text-smoke tracking-[0.2em] uppercase mt-3 block select-text">
              Trained Waitstaff
            </span>
          </div>

          {/* Stat 2 */}
          <div ref={s2Ref} className="text-center px-4 border-r-0 lg:border-r lg:border-gold-true/20">
            <span className="font-accent text-5xl md:text-7xl text-gold-bright block select-text">
              {num2}+
            </span>
            <span className="font-clean text-[10px] md:text-xs text-smoke tracking-[0.2em] uppercase mt-3 block select-text">
              Menu Items
            </span>
          </div>

          {/* Stat 3 */}
          <div ref={s3Ref} className="text-center px-4 border-r border-gold-true/0 lg:border-r lg:border-gold-true/20">
            <span className="font-accent text-5xl md:text-7xl text-gold-bright block select-text">
              {num3}
            </span>
            <span className="font-clean text-[10px] md:text-xs text-smoke tracking-[0.2em] uppercase mt-3 block select-text">
              Private Cabins
            </span>
          </div>

          {/* Stat 4 */}
          <div ref={s4Ref} className="text-center px-4">
            <span className="font-accent text-5xl md:text-7xl text-gold-bright block select-text">
              {num4}
            </span>
            <span className="font-clean text-[10px] md:text-xs text-smoke tracking-[0.2em] uppercase mt-3 block select-text">
              Kids Play Zone
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
