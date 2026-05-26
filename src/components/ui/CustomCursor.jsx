import React, { useEffect, useRef, useState } from 'react';

/**
 * CustomCursor Component - Dual-ring luxury mouse cursor for desktop.
 */
export default function CustomCursor() {
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  // Mouse coords
  const mouse = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Check if device is touch-enabled
    const mediaQuery = window.matchMedia('(hover: none)');
    setIsTouchDevice(mediaQuery.matches);

    if (mediaQuery.matches) return;

    // Enable custom cursor styles on body (hides default cursor)
    document.body.classList.add('custom-cursor-enabled');

    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;

      // Position inner dot instantly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animate outer ring with smooth lag (lerp)
    let animationId;
    const lerp = (start, end, amt) => (1 - amt) * start + amt * end;

    const animateRing = () => {
      // ~80ms lag calculation
      ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, 0.15);
      ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, 0.15);

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }
      animationId = requestAnimationFrame(animateRing);
    };
    animationId = requestAnimationFrame(animateRing);

    // Listen to hover states for links, buttons, and custom triggers
    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      const isHoverable =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.hasAttribute('data-cursor-hover') ||
        target.closest('[data-cursor-hover]');

      setIsHovered(!!isHoverable);
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationId);
      document.body.classList.remove('custom-cursor-enabled');
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Inner Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] bg-gold-true rounded-full pointer-events-none z-[9998] mix-blend-difference"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
      {/* Outer Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9998] border border-gold-true/60 transition-all duration-300 ease-luxury ${
          isHovered
            ? 'w-14 h-14 -ml-[28px] -mt-[28px] bg-gold-true/10 border-gold-bright shadow-gold'
            : 'w-9 h-9 -ml-[18px] -mt-[18px]'
        }`}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
    </>
  );
}
