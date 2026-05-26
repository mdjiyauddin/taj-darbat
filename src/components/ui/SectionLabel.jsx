import React from 'react';

/**
 * SectionLabel Component
 * @param {Object} props
 * @param {string} props.text - Label text to show.
 */
export default function SectionLabel({ text }) {
  return (
    <span className="font-clean text-xs text-smoke tracking-[0.3em] uppercase mb-4 block">
      ✦ {text} ✦
    </span>
  );
}
