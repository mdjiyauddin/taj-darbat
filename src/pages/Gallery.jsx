import React, { useState, useEffect } from 'react';
import GalleryFilter from '../components/gallery/GalleryFilter';
import GalleryGrid from '../components/gallery/GalleryGrid';
import Lightbox from '../components/gallery/Lightbox';
import GoldDivider from '../components/ui/GoldDivider';
import { useLightbox } from '../hooks/useLightbox';
import { galleryImages } from '../data/galleryImages';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter images first so we can bind lightbox index cycling correctly
  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  const {
    isOpen,
    activeIndex,
    openLightbox,
    closeLightbox,
    nextImage,
    prevImage
  } = useLightbox(filteredImages);

  useEffect(() => {
    document.title = "Taj Dabar — Gallery";
    const metaDesc = document.querySelector('meta[name="description"]');
    const contentText = "Browse photos of Taj Dabar in Azamgarh. Admire our rich hand-carved walnut wood interior, private cabins, family dining, and our mouthwatering signature Mughlai and tandoori dishes.";
    
    if (metaDesc) {
      metaDesc.setAttribute("content", contentText);
    }
  }, []);

  return (
    <div className="bg-obsidian min-h-screen text-cream relative z-10 pt-20">
      {/* Page Header */}
      <section className="bg-mahogany py-32 text-center relative overflow-hidden border-b border-gold-true/10">
        <div className="absolute inset-0 noise-overlay opacity-30 pointer-events-none" />
        
        <div className="relative z-10 px-6">
          <h1 className="font-accent text-5xl md:text-6xl text-gold-true tracking-widest select-text">
            OUR GALLERY
          </h1>
          <p className="font-royal italic text-xl md:text-2xl text-cream mt-4 select-text">
            A visual journey through handcrafted timber, amber lanterns, and royal culinary arts.
          </p>
          <GoldDivider className="!mt-8" />
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-6">
          <GalleryFilter
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
        </div>
      </section>

      {/* Masonry Grid Section */}
      <section className="pb-24 pt-4">
        <GalleryGrid
          activeCategory={activeCategory}
          onImageClick={openLightbox}
        />
      </section>

      {/* Fullscreen Lightbox Modal */}
      <Lightbox
        isOpen={isOpen}
        activeIndex={activeIndex}
        images={filteredImages}
        onClose={closeLightbox}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </div>
  );
}
