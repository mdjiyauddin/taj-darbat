import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye } from 'lucide-react';
import { galleryImages } from '../../data/galleryImages';

/**
 * GalleryGrid Component - Renders gallery images in CSS masonry columns.
 * @param {Object} props
 * @param {string} props.activeCategory - Selected category to filter.
 * @param {Function} props.onImageClick - Callback when image card is clicked.
 */
export default function GalleryGrid({ activeCategory, onImageClick }) {
  // Filter images based on categories
  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-6 select-none">
      {/* Masonry Column Layout */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance] w-full">
        <AnimatePresence mode="popLayout">
          {filteredImages.map((img, index) => (
            <motion.div
              key={img.id}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              onClick={() => onImageClick(index)}
              className="break-inside-avoid mb-6 relative group overflow-hidden rounded-sm cursor-pointer border border-gold-true/15 hover:border-gold-true/50 transition-all duration-300"
            >
              {/* Image element */}
              <img
                src={img.url}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="w-full object-cover rounded-sm transition-transform duration-500 group-hover:scale-[1.03]"
              />

              {/* Hover Dark Overlay & Center Eye Icon */}
              <div className="absolute inset-0 bg-obsidian/40 border border-gold-true/0 group-hover:border-gold-true/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-gold-true/25 flex items-center justify-center backdrop-blur-sm border border-gold-true/50 shadow-gold">
                  <Eye className="w-6 h-6 text-gold-bright scale-90 group-hover:scale-100 transition-all duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
