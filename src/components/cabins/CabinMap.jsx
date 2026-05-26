import React from 'react';
import { useCabinStore } from '../../store/cabinStore';
import { cabins } from '../../data/cabins';

/**
 * CabinMap Component - Interactive SVG restaurant floor plan.
 */
export default function CabinMap() {
  const selectedCabinId = useCabinStore((state) => state.selectedCabinId);
  const setSelectedCabin = useCabinStore((state) => state.setSelectedCabin);

  const handleSelectCabin = (id) => {
    const cabin = cabins.find((c) => c.id === id);
    if (cabin) {
      setSelectedCabin(cabin.id, cabin.name);
    }
  };

  const isActive = (id) => selectedCabinId === id;

  return (
    <div className="w-full select-none flex flex-col items-center">
      <span className="font-clean text-[10px] text-gold-deep tracking-[0.2em] uppercase mb-4 block">
        🗺️ Interactive Cabin Floor Plan
      </span>
      
      <div className="w-full border border-gold-true/20 rounded-sm p-4 bg-mahogany/45 relative shadow-gold">
        <svg
          viewBox="0 0 600 300"
          className="w-full h-auto text-gold-true"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Central walk path */}
          <rect
            x="30"
            y="115"
            width="540"
            height="70"
            fill="rgba(201, 168, 76, 0.03)"
            stroke="#C9A84C"
            strokeWidth="0.5"
            strokeOpacity="0.25"
            strokeDasharray="4 4"
            rx="4"
          />
          <text
            x="300"
            y="155"
            textAnchor="middle"
            className="font-clean text-[9px] md:text-[10px] tracking-[0.35em] fill-smoke/60 uppercase"
          >
            Central Dining Walkway
          </text>

          {/* Top 3 Cabins */}
          {/* Cabin 1 */}
          <g className="cursor-pointer group" onClick={() => handleSelectCabin(1)}>
            <rect
              x="30"
              y="20"
              width="150"
              height="75"
              fill={isActive(1) ? "rgba(201, 168, 76, 0.22)" : "#1C0F06"}
              stroke={isActive(1) ? "#C9A84C" : "rgba(201, 168, 76, 0.3)"}
              strokeWidth={isActive(1) ? "1.75" : "1"}
              rx="3"
              className="transition-all duration-300"
            />
            <text x="105" y="52" textAnchor="middle" className="font-royal text-base fill-ivory group-hover:fill-gold-bright transition-colors">
              Cabin 1
            </text>
            <text x="105" y="72" textAnchor="middle" className="font-clean text-[8px] tracking-wider fill-gold-true uppercase">
              {isActive(1) ? "Selected" : "Heritage Suite"}
            </text>
          </g>

          {/* Cabin 2 */}
          <g className="cursor-pointer group" onClick={() => handleSelectCabin(2)}>
            <rect
              x="225"
              y="20"
              width="150"
              height="75"
              fill={isActive(2) ? "rgba(201, 168, 76, 0.22)" : "#1C0F06"}
              stroke={isActive(2) ? "#C9A84C" : "rgba(201, 168, 76, 0.3)"}
              strokeWidth={isActive(2) ? "1.75" : "1"}
              rx="3"
              className="transition-all duration-300"
            />
            <text x="300" y="52" textAnchor="middle" className="font-royal text-base fill-ivory group-hover:fill-gold-bright transition-colors">
              Cabin 2
            </text>
            <text x="300" y="72" textAnchor="middle" className="font-clean text-[8px] tracking-wider fill-gold-true uppercase">
              {isActive(2) ? "Selected" : "Forest Nook"}
            </text>
          </g>

          {/* Cabin 3 */}
          <g className="cursor-pointer group" onClick={() => handleSelectCabin(3)}>
            <rect
              x="420"
              y="20"
              width="150"
              height="75"
              fill={isActive(3) ? "rgba(201, 168, 76, 0.22)" : "#1C0F06"}
              stroke={isActive(3) ? "#C9A84C" : "rgba(201, 168, 76, 0.3)"}
              strokeWidth={isActive(3) ? "1.75" : "1"}
              rx="3"
              className="transition-all duration-300"
            />
            <text x="495" y="52" textAnchor="middle" className="font-royal text-base fill-ivory group-hover:fill-gold-bright transition-colors">
              Cabin 3
            </text>
            <text x="495" y="72" textAnchor="middle" className="font-clean text-[8px] tracking-wider fill-gold-true uppercase">
              {isActive(3) ? "Selected" : "Royal Alcove"}
            </text>
          </g>

          {/* Bottom 3 Cabins */}
          {/* Cabin 4 */}
          <g className="cursor-pointer group" onClick={() => handleSelectCabin(4)}>
            <rect
              x="30"
              y="205"
              width="150"
              height="75"
              fill={isActive(4) ? "rgba(201, 168, 76, 0.22)" : "#1C0F06"}
              stroke={isActive(4) ? "#C9A84C" : "rgba(201, 168, 76, 0.3)"}
              strokeWidth={isActive(4) ? "1.75" : "1"}
              rx="3"
              className="transition-all duration-300"
            />
            <text x="105" y="238" textAnchor="middle" className="font-royal text-base fill-ivory group-hover:fill-gold-bright transition-colors">
              Cabin 4
            </text>
            <text x="105" y="258" textAnchor="middle" className="font-clean text-[8px] tracking-wider fill-gold-true uppercase">
              {isActive(4) ? "Selected" : "Walnut Den"}
            </text>
          </g>

          {/* Cabin 5 */}
          <g className="cursor-pointer group" onClick={() => handleSelectCabin(5)}>
            <rect
              x="225"
              y="205"
              width="150"
              height="75"
              fill={isActive(5) ? "rgba(201, 168, 76, 0.22)" : "#1C0F06"}
              stroke={isActive(5) ? "#C9A84C" : "rgba(201, 168, 76, 0.3)"}
              strokeWidth={isActive(5) ? "1.75" : "1"}
              rx="3"
              className="transition-all duration-300"
            />
            <text x="300" y="238" textAnchor="middle" className="font-royal text-base fill-ivory group-hover:fill-gold-bright transition-colors">
              Cabin 5
            </text>
            <text x="300" y="258" textAnchor="middle" className="font-clean text-[8px] tracking-wider fill-gold-true uppercase">
              {isActive(5) ? "Selected" : "Amber Room"}
            </text>
          </g>

          {/* Cabin 6 */}
          <g className="cursor-pointer group" onClick={() => handleSelectCabin(6)}>
            <rect
              x="420"
              y="205"
              width="150"
              height="75"
              fill={isActive(6) ? "rgba(201, 168, 76, 0.22)" : "#1C0F06"}
              stroke={isActive(6) ? "#C9A84C" : "rgba(201, 168, 76, 0.3)"}
              strokeWidth={isActive(6) ? "1.75" : "1"}
              rx="3"
              className="transition-all duration-300"
            />
            <text x="495" y="238" textAnchor="middle" className="font-royal text-base fill-ivory group-hover:fill-gold-bright transition-colors">
              Cabin 6
            </text>
            <text x="495" y="258" textAnchor="middle" className="font-clean text-[8px] tracking-wider fill-gold-true uppercase">
              {isActive(6) ? "Selected" : "Lantern Corner"}
            </text>
          </g>
        </svg>
      </div>

      <p className="font-clean text-[10px] text-smoke/70 tracking-wider text-center mt-3">
        * Click any booth directly on the plan above to make your selection
      </p>
    </div>
  );
}
