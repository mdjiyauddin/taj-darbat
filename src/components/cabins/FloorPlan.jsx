import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCabinStore } from '../../store/cabinStore';
import { cabins } from '../../data/cabins';

const cabinRects = [
  { id: 1, x: 40, y: 40, w: 100, h: 70, label: 'C1' },
  { id: 2, x: 180, y: 40, w: 100, h: 70, label: 'C2' },
  { id: 3, x: 320, y: 40, w: 100, h: 70, label: 'C3' },
  { id: 4, x: 460, y: 40, w: 100, h: 70, label: 'C4' },
  { id: 5, x: 40, y: 200, w: 70, h: 100, label: 'C5' },
  { id: 6, x: 690, y: 200, w: 70, h: 100, label: 'C6' },
];

export default function FloorPlan() {
  const selectedCabinId = useCabinStore((s) => s.selectedCabinId);
  const setSelectedCabin = useCabinStore((s) => s.setSelectedCabin);
  const [tooltip, setTooltip] = useState(null);

  const selectCabin = (id) => {
    const cabin = cabins.find((c) => c.id === id);
    if (!cabin) return;
    setSelectedCabin(cabin.id, cabin.name);
    setTooltip({ name: cabin.name, x: id <= 4 ? id * 120 : id === 5 ? 80 : 720, y: id <= 4 ? 90 : 260 });
    setTimeout(() => setTooltip(null), 3000);
    document.getElementById('cabin-booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full max-w-[900px] mx-auto">
      <svg viewBox="0 0 800 520" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="800" height="520" fill="#1C0F06" rx="4" />

        <rect
          x="20"
          y="20"
          width="760"
          height="480"
          fill="none"
          stroke="rgba(201,168,76,0.4)"
          strokeWidth="1.5"
          rx="4"
        />

        <rect x="340" y="470" width="120" height="30" fill="#2E1A0E" stroke="rgba(201,168,76,0.35)" rx="2" />
        <text x="400" y="490" textAnchor="middle" fill="#C8B89A" fontSize="11" fontFamily="DM Sans, sans-serif">
          Entrance
        </text>

        <rect x="620" y="400" width="140" height="80" fill="rgba(46,26,14,0.8)" stroke="rgba(76,175,106,0.4)" rx="6" />
        <text x="690" y="445" textAnchor="middle" fill="#4CAF6A" fontSize="11" fontFamily="DM Sans, sans-serif">
          Kids Zone
        </text>

        <rect x="680" y="30" width="80" height="50" fill="#2E1A0E" stroke="rgba(201,168,76,0.25)" rx="2" />
        <text x="720" y="60" textAnchor="middle" fill="#C8B89A" fontSize="9" fontFamily="DM Sans, sans-serif">
          Bath
        </text>

        {[0, 1, 2, 3, 4, 5].map((i) => {
          const tx = 280 + (i % 3) * 55;
          const ty = 280 + Math.floor(i / 3) * 55;
          return (
            <g key={i} transform={`translate(${tx},${ty})`}>
              <rect width="20" height="20" fill="#2E1A0E" stroke="rgba(201,168,76,0.25)" />
              <rect x="4" y="22" width="4" height="6" fill="rgba(201,168,76,0.2)" />
              <rect x="12" y="22" width="4" height="6" fill="rgba(201,168,76,0.2)" />
            </g>
          );
        })}

        {cabinRects.map((c) => {
          const active = selectedCabinId === c.id;
          return (
            <g
              key={c.id}
              className="cursor-pointer"
              onClick={() => selectCabin(c.id)}
              onMouseEnter={(e) => {
                if (!active) e.currentTarget.querySelector('rect').setAttribute('fill', 'rgba(201,168,76,0.25)');
              }}
              onMouseLeave={(e) => {
                if (!active) e.currentTarget.querySelector('rect').setAttribute('fill', '#2E1A0E');
              }}
            >
              <rect
                x={c.x}
                y={c.y}
                width={c.w}
                height={c.h}
                rx="3"
                fill={active ? 'rgba(201,168,76,0.45)' : '#2E1A0E'}
                stroke={active ? '#E8C96A' : 'rgba(201,168,76,0.4)'}
                strokeWidth={active ? 2 : 1}
                style={active ? { filter: 'drop-shadow(0 0 12px rgba(232,201,106,0.5))' } : {}}
              />
              <text
                x={c.x + c.w / 2}
                y={c.y + c.h / 2 + 4}
                textAnchor="middle"
                fill="rgba(201,168,76,0.7)"
                fontSize="11"
                fontFamily="Cinzel Decorative, serif"
              >
                {c.label}
              </text>
            </g>
          );
        })}
      </svg>

      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 inline-block bg-walnut border border-gold-true/50 px-4 py-2 rounded-sm text-ivory text-sm font-clean"
          >
            {tooltip.name} · Seats 2–6
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
