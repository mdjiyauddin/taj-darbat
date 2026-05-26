import React, { useEffect, useState } from 'react';

/**
 * ScrollProgress Component - Displays a thin, gold gradient scroll progress bar.
 */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const scrollY = window.scrollY;

      const totalScrollable = scrollHeight - clientHeight;
      if (totalScrollable <= 0) {
        setProgress(0);
        return;
      }

      const scrolledPercentage = (scrollY / totalScrollable) * 100;
      setProgress(scrolledPercentage);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on load to initialize correct width
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-gold-deep to-gold-bright z-[9998] transition-[width] duration-75 ease-linear pointer-events-none"
      style={{ width: `${progress}%` }}
    />
  );
}
