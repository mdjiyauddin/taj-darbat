import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates an element with a fade-in-up transition.
 * @param {HTMLElement} element - The target element.
 * @param {number} [delay] - Animation delay.
 * @param {number} [y] - Starting y position offset.
 * @param {number} [duration] - Animation duration.
 */
export const fadeInUp = (element, delay = 0, y = 40, duration = 0.8) => {
  if (!element) return null;
  return gsap.fromTo(
    element,
    { opacity: 0, y: y },
    { opacity: 1, y: 0, delay: delay, duration: duration, ease: 'power2.out' }
  );
};

/**
 * Staggers a fade-in-up animation across multiple elements.
 * @param {HTMLElement[]} elements - Array of target elements.
 * @param {number} [stagger] - Stagger delay between elements.
 * @param {number} [y] - Starting y position offset.
 * @param {number} [duration] - Animation duration.
 */
export const staggerFadeInUp = (elements, stagger = 0.08, y = 40, duration = 0.8) => {
  if (!elements || elements.length === 0) return null;
  return gsap.fromTo(
    elements,
    { opacity: 0, y: y },
    { opacity: 1, y: 0, stagger: stagger, duration: duration, ease: 'power2.out' }
  );
};

/**
 * Animates an element scaling in.
 * @param {HTMLElement} element - The target element.
 * @param {number} [delay] - Animation delay.
 * @param {number} [duration] - Animation duration.
 */
export const scaleIn = (element, delay = 0, duration = 0.8) => {
  if (!element) return null;
  return gsap.fromTo(
    element,
    { opacity: 0, scale: 0.95 },
    { opacity: 1, scale: 1, delay: delay, duration: duration, ease: 'power2.out' }
  );
};

/**
 * Applies a smooth vertical parallax effect to an element.
 * @param {HTMLElement} element - The target element.
 * @param {number} [speed] - Speed/distance of the parallax movement.
 */
export const parallaxY = (element, speed = 50) => {
  if (!element) return null;
  return gsap.to(element, {
    y: speed,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      scrub: true,
      start: 'top bottom',
      end: 'bottom top',
    }
  });
};
