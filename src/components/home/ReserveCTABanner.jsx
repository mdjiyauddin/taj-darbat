import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import PrimaryButton from '../ui/PrimaryButton';
import GhostButton from '../ui/GhostButton';
import * as images from '../../utils/imageUrls';

gsap.registerPlugin(ScrollTrigger);

export default function ReserveCTABanner() {
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    // Scale and opacity scroll triggers
    const tween = gsap.fromTo(
      content,
      { scale: 0.94, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: content,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );

    return () => {
      tween.kill();
      ScrollTrigger.refresh();
    };
  }, []);

  const handleWhatsAppChat = () => {
    window.open("https://wa.me/919999999999?text=Hi!%20I'd%20like%20to%20book%20a%20table%20at%20Taj%20Dabar.", '_blank');
  };

  const handlePhoneCall = () => {
    window.location.href = "tel:+919999999999";
  };

  return (
    <section
      ref={containerRef}
      className="relative py-36 overflow-hidden z-10 bg-obsidian flex items-center justify-center text-center"
    >
      {/* Background Image & Vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src={images.HERO_3}
          alt="Taj Dabar fine dining setup background"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-obsidian/90" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 px-6 max-w-4xl mx-auto flex flex-col items-center"
      >
        <SectionLabel text="RESERVATIONS" />
        <h2 className="font-royal italic text-4xl md:text-5xl lg:text-[52px] text-ivory max-w-[680px] leading-tight select-text">
          Don't Wait for a Special Occasion.<br />
          <span className="text-gold-true block mt-2">Every Meal Here IS One.</span>
        </h2>

        <GoldDivider className="!my-10" />

        <div className="mt-8 select-text">
          <a
            href="tel:+919999999999"
            className="font-clean text-2xl md:text-3xl text-gold-bright font-light tracking-wide hover:text-gold-true transition-colors duration-300 flex items-center justify-center gap-3"
          >
            <span>📞</span> +91 99999 99999
          </a>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-5 justify-center mt-8 w-full max-w-md">
          <PrimaryButton onClick={handleWhatsAppChat} className="flex-1 min-w-[200px]">
            Reserve on WhatsApp
          </PrimaryButton>
          <GhostButton onClick={handlePhoneCall} className="flex-1 min-w-[200px]">
            Call Us Now
          </GhostButton>
        </div>

        <p className="font-clean text-xs md:text-sm text-smoke mt-6 select-text">
          We confirm your table within 30 minutes.
        </p>
      </div>
    </section>
  );
}
