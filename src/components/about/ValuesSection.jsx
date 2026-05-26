import React from 'react';
import GoldDivider from '../ui/GoldDivider';
const values = [
  {
    title: 'Freshness',
    icon: (
      <svg viewBox="0 0 48 48" className="w-12 h-12 mx-auto" fill="none" stroke="#C9A84C" strokeWidth="1.2">
        <path d="M24 8 C16 20 8 24 8 32 C8 38 14 42 24 42 C34 42 40 38 40 32 C40 24 32 20 24 8Z" />
        <path d="M24 8 L24 42" />
      </svg>
    ),
    text: 'No frozen shortcuts. Spices ground in-house, paneer made daily, biryani sealed fresh each service.',
  },
  {
    title: 'Family',
    icon: (
      <svg viewBox="0 0 48 48" className="w-12 h-12 mx-auto" fill="none" stroke="#C9A84C" strokeWidth="1.2">
        <circle cx="16" cy="14" r="5" />
        <circle cx="32" cy="14" r="5" />
        <circle cx="24" cy="10" r="4" />
        <path d="M8 40 C8 30 12 26 16 26 L32 26 C36 26 40 30 40 40" />
      </svg>
    ),
    text: 'Kids play zone, family booths, high chairs ready — grandparents to toddlers, everyone belongs.',
  },
  {
    title: 'Craft',
    icon: (
      <svg viewBox="0 0 48 48" className="w-12 h-12 mx-auto" fill="none" stroke="#C9A84C" strokeWidth="1.2">
        <path d="M10 38 L20 12 L28 12 L18 38Z" />
        <rect x="26" y="20" width="14" height="6" rx="1" />
      </svg>
    ),
    text: 'Every walnut panel hand-finished. Six private cabins built as rooms, not partitioned tables.',
  },
];

export default function ValuesSection() {
  return (
    <section className="bg-obsidian py-24 px-8 lg:px-20">
      <h2 className="font-royal italic text-5xl text-ivory text-center">What We Stand For</h2>
      <GoldDivider className="!mt-8 !mb-16" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {values.map((v) => (
          <div
            key={v.title}
            className="bg-walnut border border-gold-true/20 rounded-sm p-10 text-center hover:border-gold-true/50 hover:shadow-gold transition-all duration-400"
          >
            {v.icon}
            <h3 className="font-royal text-2xl text-ivory mt-6">{v.title}</h3>
            <p className="font-clean text-sm text-smoke leading-relaxed mt-3">{v.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
