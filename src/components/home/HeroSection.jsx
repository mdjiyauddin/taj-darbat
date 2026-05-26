import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';
import * as images from '../../utils/imageUrls';
import PrimaryButton from '../ui/PrimaryButton';
import GhostButton from '../ui/GhostButton';
import GoldDivider from '../ui/GoldDivider';
import { useNavigate } from 'react-router-dom';

const slides = [
  { img: images.HERO_1, animationClass: 'animate-ken-burns-1' },
  { img: images.HERO_2, animationClass: 'animate-ken-burns-2' },
  { img: images.HERO_3, animationClass: 'animate-ken-burns-3' }
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  // Slide cycle logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // tsParticles initialisation
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  // Particles config
  const particlesConfig = {
    background: {
      color: {
        value: "transparent"
      }
    },
    fpsLimit: 60,
    particles: {
      number: {
        value: 60,
        density: {
          enable: true,
          value_area: 800
        }
      },
      color: {
        value: "#C9A84C"
      },
      shape: {
        type: "circle"
      },
      opacity: {
        value: 0.4,
        random: true,
        anim: {
          enable: true,
          speed: 0.5,
          opacity_min: 0.1,
          sync: false
        }
      },
      size: {
        value: 2,
        random: true,
        anim: {
          enable: false
        }
      },
      move: {
        enable: true,
        speed: 0.4,
        direction: "top",
        random: true,
        straight: false,
        out_mode: "out",
        bounce: false
      },
      line_linked: {
        enable: false
      }
    },
    detectRetina: true
  };

  // Text Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] }
    }
  };

  return (
    <section className="relative w-full h-screen min-h-screen overflow-hidden flex items-center bg-obsidian">
      {/* LAYER 1: Ken Burns Slideshow */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={slides[currentSlide].img}
              alt={`Taj Dabar luxury slideshow ${currentSlide + 1}`}
              loading="lazy"
              decoding="async"
              className={`w-full h-full object-cover object-center ${slides[currentSlide].animationClass}`}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* LAYER 2: Gradients overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Bottom to top vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent" />
        {/* Left to right text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/50 to-transparent" />
        {/* Top dark bar */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 to-transparent h-1/5" />
      </div>

      {/* LAYER 3: Gold particles */}
      <Particles
        id="tsparticles-hero"
        init={particlesInit}
        options={particlesConfig}
        className="absolute inset-0 z-20 pointer-events-none"
      />

      {/* LAYER 4: Hero Content */}
      <div className="relative z-30 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 w-full flex items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-[680px]"
        >
          {/* Label */}
          <motion.p
            variants={itemVariants}
            className="font-clean text-xs text-smoke tracking-[0.3em] uppercase mb-4"
          >
            ✦ AZAMGARH'S FINEST DINING ✦
          </motion.p>

          {/* Main Title */}
          <motion.h2
            variants={itemVariants}
            className="font-accent text-5xl sm:text-7xl md:text-hero text-gold-true tracking-[0.12em] leading-none select-text"
          >
            TAJ <br />
            DABAR
          </motion.h2>

          {/* Line separator */}
          <motion.div
            variants={itemVariants}
            className="w-16 h-px bg-gold-true my-5"
          />

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="font-royal italic text-xl sm:text-2xl text-ivory tracking-wide leading-relaxed select-text"
          >
            Where Every Meal Becomes a Memory
          </motion.p>

          {/* Divider */}
          <motion.div variants={itemVariants}>
            <GoldDivider className="!my-6 !justify-start" />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 mt-6"
          >
            <PrimaryButton onClick={() => navigate('/reserve')}>
              Reserve Your Table
            </PrimaryButton>
            <GhostButton onClick={() => navigate('/menu')}>
              Explore Our Menu
            </GhostButton>
          </motion.div>

          {/* Badge Pills */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 mt-8"
          >
            <span className="border border-gold-true/40 text-smoke text-xs tracking-wider px-4 py-2 rounded-full backdrop-blur-sm">
              🪵 Wooden Interiors
            </span>
            <span className="border border-gold-true/40 text-smoke text-xs tracking-wider px-4 py-2 rounded-full backdrop-blur-sm">
              🍽️ Veg & Non-Veg
            </span>
            <span className="border border-gold-true/40 text-smoke text-xs tracking-wider px-4 py-2 rounded-full backdrop-blur-sm">
              👨‍👩‍👧 Family + Cabins
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* LAYER 5: Slide Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className="h-1.5 focus:outline-none"
            aria-label={`Go to slide ${index + 1}`}
          >
            <span
              className={`block h-full rounded-full transition-all duration-300 ${
                currentSlide === index ? 'bg-gold-true w-6' : 'bg-smoke/40 w-2'
              }`}
            />
          </button>
        ))}
      </div>

      {/* LAYER 6: Scroll Indicator */}
      <div className="absolute bottom-8 right-10 z-30 hidden md:flex flex-col items-center gap-2">
        <span className="text-[10px] text-smoke tracking-[0.25em] vertical-text select-none uppercase">
          Scroll
        </span>
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 text-gold-true animate-pulse-gold fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
        </svg>
      </div>
    </section>
  );
}
