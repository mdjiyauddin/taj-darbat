import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Custom hook to apply GSAP scroll-triggered fade-in-up animation.
 * @param {React.RefObject} ref - The React ref of the element to animate.
 * @param {Object} [config] - Configuration overrides.
 */
export const useScrollAnimation = (ref, config = {}) => {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const y = config.y !== undefined ? config.y : 40;
    const duration = config.duration || 0.8;
    const ease = config.ease || 'power2.out';
    const start = config.start || 'top 75%';
    const delay = config.delay || 0;

    // Apply will-change for performance optimization
    element.style.willChange = 'transform, opacity';

    const animation = gsap.fromTo(
      element,
      { opacity: 0, y: y },
      {
        opacity: 1,
        y: 0,
        duration: duration,
        delay: delay,
        ease: ease,
        scrollTrigger: {
          trigger: element,
          start: start,
          toggleActions: 'play none none none',
        },
      }
    );

    ScrollTrigger.refresh();

    return () => {
      animation.kill();
      if (animation.scrollTrigger) {
        animation.scrollTrigger.kill();
      }
      ScrollTrigger.refresh();
    };
  }, [ref, config.y, config.duration, config.ease, config.start, config.delay]);
};
