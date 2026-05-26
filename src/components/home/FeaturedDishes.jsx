import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '../ui/SectionLabel';
import GoldDivider from '../ui/GoldDivider';
import PrimaryButton from '../ui/PrimaryButton';
import DishCard from '../menu/DishCard';
import { dishes } from '../../data/dishes';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedDishes() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef(null);

  // Filter 6 featured dishes
  const featuredDishes = dishes.filter(d => d.featured).slice(0, 6);

  useEffect(() => {
    const titleEl = titleRef.current;
    const cardsContainer = cardsRef.current;

    if (!titleEl || !cardsContainer) return;

    // Header fade-in
    const headerTween = gsap.fromTo(
      titleEl,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: titleEl,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Stagger cards fade-in when viewport entered
    const cards = cardsContainer.children;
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
          trigger: cardsContainer,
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

  return (
    <section
      ref={sectionRef}
      className="bg-obsidian noise-overlay py-32 px-6 md:px-12 lg:px-20 relative z-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16 flex flex-col items-center">
          <SectionLabel text="TONIGHT'S FINEST" />
          <h2 className="font-royal italic text-section text-ivory leading-tight md:text-section-sm">
            Tonight's Finest
          </h2>
          <p className="font-clean text-base md:text-lg text-smoke mt-4 max-w-lg select-text">
            Handpicked specialties representing the heights of classic Awadhi and Mughlai culinary craft.
          </p>
          <GoldDivider className="!my-6" />
        </div>

        {/* Dishes Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuredDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <PrimaryButton onClick={() => navigate('/menu')}>
            View Full Menu →
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}
