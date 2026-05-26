import React, { useEffect } from 'react';
import * as images from '../utils/imageUrls';
import BrandStory from '../components/about/BrandStory';
import ValuesSection from '../components/about/ValuesSection';
import ChefCard from '../components/about/ChefCard';
import PullQuote from '../components/about/PullQuote';

export default function About() {
  useEffect(() => {
    document.title = 'Taj Dabar — About Us';
    const meta = document.querySelector('meta[name="description"]');
    const text =
      'The story of Taj Dabar — Azamgarh\'s walnut-wood fine dining restaurant. Hand-built interiors, Awadhi kitchen, family seating, and private cabins.';
    if (meta) meta.setAttribute('content', text);
    else {
      const el = document.createElement('meta');
      el.name = 'description';
      el.content = text;
      document.head.appendChild(el);
    }
  }, []);

  return (
    <div className="bg-obsidian min-h-screen pt-20">
      <header className="relative h-72 overflow-hidden">
        <img
          src={images.HERO_1}
          alt="Fine dining at Taj Dabar"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-obsidian/85" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <h1 className="font-accent text-5xl md:text-6xl text-gold-true tracking-widest">About Taj Dabar</h1>
        </div>
      </header>
      <BrandStory />
      <ValuesSection />
      <ChefCard />
      <PullQuote />
    </div>
  );
}
