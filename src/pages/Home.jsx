import React, { useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import MarqueeStrip from '../components/home/MarqueeStrip';
import OurStory from '../components/home/OurStory';
import FeaturedDishes from '../components/home/FeaturedDishes';
import ExperienceNumbers from '../components/home/ExperienceNumbers';
import CabinsPreview from '../components/home/CabinsPreview';
import FamilyKidsZone from '../components/home/FamilyKidsZone';
import ServiceExcellence from '../components/home/ServiceExcellence';
import MenuPreviewTabs from '../components/home/MenuPreviewTabs';
import Testimonials from '../components/home/Testimonials';
import ReserveCTABanner from '../components/home/ReserveCTABanner';

export default function Home() {
  useEffect(() => {
    // Dynamic page title & SEO meta description
    document.title = "Taj Dabar — Home";
    
    let metaDesc = document.querySelector('meta[name="description"]');
    const contentText = "Welcome to Taj Dabar, Azamgarh's premier fine-dining destination. Handcrafted from seasoned walnut wood, serving exquisite Veg & Non-Veg cuisine, private cabins, family seating, and a Kids Play Zone.";
    
    if (metaDesc) {
      metaDesc.setAttribute("content", contentText);
    } else {
      const meta = document.createElement('meta');
      meta.name = "description";
      meta.content = contentText;
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div className="relative w-full">
      <HeroSection />
      <MarqueeStrip />
      <OurStory />
      <FeaturedDishes />
      <ExperienceNumbers />
      <CabinsPreview />
      <FamilyKidsZone />
      <ServiceExcellence />
      <MenuPreviewTabs />
      <Testimonials />
      <ReserveCTABanner />
    </div>
  );
}
