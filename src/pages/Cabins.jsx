import React, { useEffect } from 'react';
import GoldDivider from '../components/ui/GoldDivider';
import FloorPlan from '../components/cabins/FloorPlan';
import CabinCards from '../components/cabins/CabinCards';
import CabinBookingForm from '../components/cabins/CabinBookingForm';

export default function Cabins() {
  useEffect(() => {
    document.title = 'Taj Dabar — Private Cabins';
    const meta = document.querySelector('meta[name="description"]');
    const text =
      'Book one of 6 handcrafted walnut private dining cabins at Taj Dabar, Azamgarh. Select from the floor plan and reserve instantly.';
    if (meta) meta.setAttribute('content', text);
  }, []);

  return (
    <div className="bg-obsidian min-h-screen pt-20">
      <section className="bg-mahogany py-24 px-8 lg:px-20">
        <div className="text-center mb-16">
          <h1 className="font-accent text-5xl text-gold-true tracking-widest">Choose Your Cabin</h1>
          <p className="font-royal italic text-xl text-smoke mt-4">
            Six private walnut rooms — pick yours on the map below
          </p>
          <GoldDivider className="!mt-8" />
        </div>
        <FloorPlan />
        <CabinCards />
      </section>

      <section id="cabin-booking" className="bg-obsidian py-24 px-8 lg:px-20 scroll-mt-24">
        <CabinBookingForm />
      </section>
    </div>
  );
}
