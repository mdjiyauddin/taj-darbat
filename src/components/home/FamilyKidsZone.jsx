import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import GhostButton from '../ui/GhostButton';
import * as images from '../../utils/imageUrls';

gsap.registerPlugin(ScrollTrigger);

export default function FamilyKidsZone() {
  const navigate = useNavigate();
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);

  useEffect(() => {
    const leftEl = leftPanelRef.current;
    const rightEl = rightPanelRef.current;

    if (!leftEl || !rightEl) return;

    // Slide in from left
    const leftTween = gsap.fromTo(
      leftEl,
      { x: -60, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: leftEl,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Slide in from right
    const rightTween = gsap.fromTo(
      rightEl,
      { x: 60, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.9,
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
    <section className="bg-obsidian noise-overlay py-32 px-6 md:px-12 lg:px-20 overflow-hidden relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">
        
        {/* Left Side: Copy & Details */}
        <div ref={leftPanelRef} className="lg:col-span-3">
          <SectionLabel text="FOR THE WHOLE FAMILY" />
          <h2 className="font-royal italic text-section text-ivory leading-tight md:text-section-sm">
            A Place Where Everyone Belongs
          </h2>
          <GoldDivider className="!my-8 !justify-start" />
          
          <p className="font-clean text-base md:text-lg text-cream leading-relaxed mb-8 select-text">
            Dining out with family should never feel like a compromise. At Taj Dabar, we have designed every corner with this belief in mind. While parents unwind in our deeply cushioned booth seats, children can explore our dedicated, fully supervised Play Zone. Safe, spotless, and stocked with games, it lets you dine with peace of mind. High chairs are always at hand, and our menu features dedicated options prepared with mild spices so your little ones can feast happily.
          </p>

          {/* Features Row */}
          <div className="space-y-6">
            {/* Feature 1 */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border border-gold-true/30 flex items-center justify-center flex-shrink-0">
                {/* Ferris Wheel SVG */}
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-gold-true fill-none stroke-current" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 2v2M12 20v2M2 12h2M20 12h2M12 12L5 5M12 12l7 7M12 12l7-7M12 12l-7 7" />
                </svg>
              </div>
              <div>
                <h4 className="font-clean text-base font-medium text-ivory select-text">
                  Dedicated Kids Play Corner
                </h4>
                <p className="font-clean text-sm text-smoke mt-1 select-text">
                  Safe, supervised, always clean, and packed with interactive games.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border border-gold-true/30 flex items-center justify-center flex-shrink-0">
                {/* Armchair SVG */}
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-gold-true fill-none stroke-current" strokeWidth="1.5">
                  <path d="M4 18v3M20 18v3M19 8v6c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1V8c0-.6.4-1 1-1h12c.6 0 1 .4 1 1z" />
                  <path d="M19 12h2a1 1 0 0 0 1-1V8a4 4 0 0 0-8 0h-4a4 4 0 0 0-8 0v3a1 1 0 0 0 1 1h2" />
                </svg>
              </div>
              <div>
                <h4 className="font-clean text-base font-medium text-ivory select-text">
                  Family Booth Seating
                </h4>
                <p className="font-clean text-sm text-smoke mt-1 select-text">
                  Generous high-backed wooden booths, high chairs, and plenty of breathing room.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border border-gold-true/30 flex items-center justify-center flex-shrink-0">
                {/* Bowl/Spoon SVG */}
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-gold-true fill-none stroke-current" strokeWidth="1.5">
                  <path d="M3 12c0 4.4 3.6 8 8 8h2c4.4 0 8-3.6 8-8H3z" />
                  <path d="M12 4v8M8 8h8M18 4l2 3" />
                </svg>
              </div>
              <div>
                <h4 className="font-clean text-base font-medium text-ivory select-text">
                  Special Kids Menu
                </h4>
                <p className="font-clean text-sm text-smoke mt-1 select-text">
                  Mild spices, fresh ingredients, smaller portions, and child-approved flavors.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <GhostButton onClick={() => navigate('/reserve')}>
              Plan Your Family Visit →
            </GhostButton>
          </div>
        </div>

        {/* Right Side: Image frame */}
        <div ref={rightPanelRef} className="lg:col-span-2 flex justify-center w-full">
          <div className="relative max-w-[400px] w-full mt-10 lg:mt-0">
            <div className="image-frame w-full h-[400px] md:h-[480px] overflow-hidden rounded-sm bg-walnut">
              <img
                src={images.FAMILY}
                alt="Happy family dining at Taj Dabar"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Corner decorations */}
            <svg className="absolute -top-10 -left-10 w-5 h-5 text-gold-true/60 pointer-events-none" viewBox="0 0 20 20">
              <path d="M0 20 V0 H20" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <svg className="absolute -bottom-10 -right-10 w-5 h-5 text-gold-true/60 pointer-events-none" viewBox="0 0 20 20">
              <path d="M20 0 V20 H0" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
}
