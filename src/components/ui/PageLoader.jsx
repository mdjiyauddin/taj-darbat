import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function PageLoader({ onLoaded }) {
  useEffect(() => {
    const timer = setTimeout(() => onLoaded(), 2000);
    return () => clearTimeout(timer);
  }, [onLoaded]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-obsidian"
    >
      <div className="text-center flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="font-accent text-3xl md:text-4xl text-gold-true tracking-[0.3em] uppercase select-none mb-6"
        >
          TAJ DABAR
        </motion.h1>

        <div className="w-[200px] h-[1px] bg-gold-true/20 relative">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.2 }}
            className="absolute left-0 top-0 h-full bg-gold-true shadow-gold-glow"
          />
        </div>
      </div>
    </motion.div>
  );
}
