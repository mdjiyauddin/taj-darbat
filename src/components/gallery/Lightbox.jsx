import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Lightbox Component - Fullscreen modal for viewing images.
 */
export default function Lightbox({
  isOpen,
  activeIndex,
  images,
  onClose,
  onNext,
  onPrev
}) {
  if (!isOpen || !images || images.length === 0) return null;

  const currentImage = images[activeIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[200] bg-obsidian/97 flex items-center justify-center select-none"
      >
        {/* Close Button (Top-Right) */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gold-true hover:text-gold-bright transition-all duration-300 p-2 focus:outline-none z-[210]"
          aria-label="Close view"
        >
          <X className="w-10 h-10 stroke-[1.5]" />
        </button>

        {/* Prev Arrow (Left) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-4 md:left-8 text-gold-true hover:text-gold-bright transition-all duration-300 p-2 focus:outline-none z-[210] hover:scale-110"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-12 h-12 stroke-[1.5]" />
        </button>

        {/* Image Content Container with crossfade animation */}
        <div className="relative max-h-[85vh] max-w-[85vw] flex flex-col items-center justify-center z-[205]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="flex flex-col items-center"
            >
              <img
                src={currentImage.url}
                alt={currentImage.alt || 'Taj Dabar gallery view'}
                className="max-h-[80vh] max-w-[85vw] md:max-w-[75vw] object-contain rounded-sm shadow-gold-glow border border-gold-true/15"
              />
              {/* Caption */}
              <p className="text-smoke font-clean text-xs md:text-sm tracking-wider mt-4 text-center select-text">
                {currentImage.alt}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Next Arrow (Right) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-4 md:right-8 text-gold-true hover:text-gold-bright transition-all duration-300 p-2 focus:outline-none z-[210] hover:scale-110"
          aria-label="Next image"
        >
          <ChevronRight className="w-12 h-12 stroke-[1.5]" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
