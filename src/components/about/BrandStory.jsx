import React from 'react';
import GoldDivider from '../ui/GoldDivider';

export default function BrandStory() {
  return (
    <section className="bg-mahogany py-24 px-8 lg:px-32 noise-overlay">
      <div className="max-w-3xl mx-auto space-y-8 font-clean text-lg text-cream leading-relaxed select-text">
        <p>
          Someone in Azamgarh looked at laminate booths and fluorescent tubes and said no. Taj Dabar was built on a single
          bet: that this city deserves a room carved entirely from seasoned walnut — arches, beams, booth backs, cabin
          doors — shaped by local artisans over months, not ordered from a catalogue.
        </p>
        <p>
          Walk in and the air changes. Amber lanterns throw soft gold across hand-finished grain. You hear families before
          you see your table. Dum biryani steam drifts through wooden arches — real wood smell, real spice, nowhere else
          in town quite like it. It feels less like a restaurant and more like being welcomed into a home that happens to
          be breathtaking.
        </p>
        <GoldDivider className="!mx-auto" />
        <p>
          The kitchen takes no shortcuts. Biryani goes into the dum pot in the morning. Dal simmers twenty-four hours.
          Paneer is made fresh each day. Every plate is earned — slow fire, whole spices, sealed pots opened at your table.
        </p>
        <p>
          Taj Dabar exists so Azamgarh never has to fly out for a birthday, an anniversary, or a promotion dinner that
          matches the moment. Every guest who walks through our door is the most important person in the room tonight. That
          is not marketing. That is how we run service.
        </p>
      </div>
    </section>
  );
}
