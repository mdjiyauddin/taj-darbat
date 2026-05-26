import { useState, useEffect } from 'react';

/**
 * Custom hook to animate a number from 0 to target when visible.
 * @param {number} target - The target number to count up to.
 * @param {React.RefObject} ref - The element to watch.
 * @returns {number} The current count value.
 */
export const useCountUp = (target, ref) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let animationFrameId;
    let startTime = null;
    const duration = 1800; // 1.8 seconds

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      const eased = easeOutCubic(percentage);
      const currentCount = Math.floor(eased * target);

      setCount(currentCount);

      if (percentage < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animationFrameId = requestAnimationFrame(animate);
            observer.unobserve(element);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [target, ref]);

  return count;
};
