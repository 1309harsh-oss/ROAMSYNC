import React, { useState } from 'react';
import { LocationId, Place } from '../types';

interface MapTabProps {
  locationId: LocationId;
  places: Place[];
  onSelectPlace: (place: Place) => void;
}

export const MapTab: React.FC<MapTabProps> = ({
  locationId,
  places,
  onSelectPlace
}) => {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  // Filter places for active location
  const locationPlaces = places.filter(p => p.locationId === locationId);

  // Custom SVG backgrounds representing layout
  const renderMapBackground = () => {
    if (locationId === 'cp') {
      // Connaught Place Concentric Rings Layout
      return (
        <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full text-stone-300 pointer-events-none opacity-80">
          {/* Radial streets */}
          <line x1="200" y1="0" x2="200" y2="400" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="0" y1="200" x2="400" y2="200" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="50" y1="50" x2="350" y2="350" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="50" y1="350" x2="350" y2="50" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Outer Circle Ring */}
          <circle cx="200" cy="200" r="160" fill="none" stroke="currentColor" strokeWidth="2" />
          {/* Middle Circle Ring */}
          <circle cx="200" cy="200" r="110" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 3" />
          {/* Inner Circle Ring */}
          <circle cx="200" cy="200" r="60" fill="none" stroke="currentColor" strokeWidth="2" />

          {/* Central Park */}
          <circle cx="200" cy="200" r="35" fill="#e2efe0" stroke="#a4d29f" strokeWidth="2" className="opacity-70" />
          <text x="200" y="203" fill="#1e4620" fontSize="8" fontWeight="bold" textAnchor="middle" className="font-sans">
            CENTRAL PARK
          </text>
          
          {/* Indian flag marker in Central Park */}
          <circle cx="200" cy="188" r="3" fill="#0052fe" />
          <line x1="200" y1="188" x2="200" y2="198" stroke="#1e4620" strokeWidth="1" />

          {/* Radial Block Labels */}
          <text x="310" y="110" fill="#a0a09a" fontSize="8" fontWeight="bold" textAnchor="middle">BLOCK D</text>
          <text x="90" y="110" fill="#a0a09a" fontSize="8" fontWeight="bold" textAnchor="middle">BLOCK K</text>
          <text x="90" y="300" fill="#a0a09a" fontSize="8" fontWeight="bold" textAnchor="middle">BLOCK G</text>
          <text x="310" y="300" fill="#a0a09a" fontSize="8" fontWeight="bold" textAnchor="middle">BLOCK A</text>
        </svg>
      );
    } else if (locationId === 'hkv') {
      // Hauz Khas Village Layout (Lake on left, ruins bottom, cafe streets right)
      return (
        <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full text-stone-300 pointer-events-none opacity-80">
          {/* Lake (Hauz-i-Alai) on left */}
          <path d="M 10 10 Q 150 150 120 380 L 10 380 Z" fill="#e0f2fe" stroke="#bae6fd" strokeWidth="2" className="opacity-60" />
          <text x="60" y="200" fill="#0369a1" fontSize="10" fontWeight="bold" transform="rotate(-75, 60, 200)" textAnchor="middle">
            ROYAL RESERVOIR LAKE
          </text>

          {/* Fort ruins adjacent to the lake */}
          <path d="M 110 250 Q 180 270 200 370 L 110 370 Z" fill="#f5ebe0" stroke="#d5bdaf" strokeWidth="2" className="opacity-70" />
          <text x="145" y="320" fill="#8c6c50" fontSize="8" fontWeight="bold" textAnchor="middle">FORT RUINS</text>

          {/* Village cafe alleys */}
          <path d="M 220 20 Q 230 180 240 380" fill="none" stroke="currentColor" strokeWidth="4" />
          <path d="M 130 100 Q 250 120 380 90" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M 180 200 Q 280 220 380 190" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M 200 290 L 380 300" fill="none" stroke="currentColor" strokeWidth="2" />

          {/* Labels */}
          <text x="320" y="65" fill="#a0a09a" fontSize="8" fontWeight="bold">BOUTIQUE LANE</text>
          <text x="310" y="160" fill="#a0a09a" fontSize="8" fontWeight="bold">CLUB AVENUE</text>
          <text x="310" y="260" fill="#a0a09a" fontSize="8" fontWeight="bold">DEER PARK GATE</text>
        </svg>
      );
    } else {
      // Chandni Chowk linear bazaar Layout
      return (
        <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full text-stone-300 pointer-events-none opacity-80">
          {/* Main Chandni Chowk Road (horizontal spine) */}
          <line x1="10" y1="200" x2="330" y2="200" stroke="currentColor" strokeWidth="8" />
          <text x="160" y="185" fill="#78716c" fontSize="9" fontWeight="bold" textAnchor="middle">
            CHANDNI CHOWK BAZAAR ROAD
          </text>

          {/* Red Fort on Far Right */}
          <rect x="330" y="110" width="60" height="180" rx="4" fill="#fee2e2" stroke="#fca5a5" strokeWidth="2" />
          <text x="360" y="205" fill="#991b1b" fontSize="9" fontWeight="bold" textAnchor="middle" transform="rotate(90, 360, 205)">
            RED FORT (LAL QILA)
          </text>

          {/* Secondary streets branching out */}
          <line x1="60" y1="200" x2="60" y2="40" stroke="currentColor" strokeWidth="3" />
          <text x="72" y="80" fill="#a0a09a" fontSize="7" fontWeight="bold" transform="rotate(90, 72, 80)">BALLIMARAN ROAD</text>

          <line x1="180" y1="200" x2="180" y2="340" stroke="currentColor" strokeWidth="3" />
          <text x="192" y="270" fill="#a0a09a" fontSize="7" fontWeight="bold" transform="rotate(90, 192, 270)">PARANTHE GALI</text>

          <line x1="120" y1="200" x2="120" y2="340" stroke="currentColor" strokeWidth="2" />
          <line x1="280" y1="200" x2="280" y2="60" stroke="currentColor" strokeWidth="2.5" />

          {/* Jama Masjid (Mughal Mosque outline bottom left-ish) */}
          <circle cx="120" cy="330" r="22" fill="#fafaf9" stroke="#78716c" strokeWidth="1.5" />
          <text x="120" y="333" fill="#44403c" fontSize="7" fontWeight="bold" textAnchor="middle">JAMA MASJID</text>
        </svg>
      );
    }
  };

  return (
    <div className="space-y-4 px-margin-mobile">
      {/* Map Card */}
      <div className="relative w-full aspect-square md:aspect-video rounded-2xl border border-outline-variant bg-surface-container-lowest overflow-hidden shadow-soft flex items-center justify-center">
        
        {/* Render Vector Grid / Architecture Outline */}
        {renderMapBackground()}

        {/* Render Live Pins */}
        {locationPlaces.map((place) => {
          const isSelected = selectedPlace?.id === place.id;
          const isScam = place.category === 'scams';

          return (
            <button
              key={place.id}
              onClick={() => setSelectedPlace(place)}
              className="absolute z-10 transition-all duration-300 focus:outline-none group/pin cursor-pointer"
              style={{
                left: `${place.coordinate.x}%`,
                top: `${place.coordinate.y}%`,
                transform: 'translate(-50%, -100%)'
              }}
            >
              {/* Outer pulsing ring for selected pin */}
              <div 
                className={`absolute left-1/2 top-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ${
                  isSelected 
                    ? `w-10 h-10 animate-ping opacity-25 ${isScam ? 'bg-error' : 'bg-primary'}` 
                    : 'w-4 h-4 opacity-0 group-hover/pin:opacity-20 bg-secondary'
                }`}
              />

              {/* Pin design */}
              <div 
                className={`relative flex items-center justify-center rounded-full border shadow-md transition-all duration-300 ${
                  isSelected 
                    ? `w-10 h-10 -translate-y-1 scale-110 ${isScam ? 'bg-error border-error-container text-white' : 'bg-primary border-primary-fixed text-white'}`
                    : `w-7 h-7 hover:scale-110 ${isScam ? 'bg-error-container/90 border-error text-error' : 'bg-white border-outline-variant text-primary hover:bg-primary-container hover:text-white'}`
                }`}
              >
                <span className="material-symbols-outlined text-sm font-semibold">
                  {place.iconName || (isScam ? 'warning' : 'location_on')}
                </span>
              </div>

              {/* Quick Hover Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover/pin:block bg-stone-900 text-stone-100 text-[10px] font-bold px-2 py-1 rounded-md whitespace-nowrap z-20 shadow-md">
                {place.name}
              </div>
            </button>
          );
        })}

        {/* Dynamic Legend Overlay */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs p-3.5 rounded-xl border border-outline-variant shadow-sm space-y-2 text-[10px] pointer-events-auto">
          <h4 className="font-bold text-primary uppercase tracking-wider">Tactical Map Keys</h4>
          <div className="space-y-1.5 font-medium text-on-surface-variant">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary" />
              <span>Safe Exploration Hubs</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-error" />
              <span>Active Scam Warning Areas</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0052fe]" />
              <span>Selected Guide Spot</span>
            </div>
          </div>
        </div>

        {/* Quick Instructions Overlay */}
        <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-xs px-2.5 py-1.5 rounded-lg border border-outline-variant text-[9px] font-bold text-on-surface-variant pointer-events-none">
          📍 TAP PINS FOR RADIAL DETECTOR
        </div>
      </div>

      {/* Selected Place Overlay Card */}
      {selectedPlace ? (
        <div className="bg-white rounded-xl border border-outline-variant p-4 shadow-hover flex gap-4 items-center justify-between animate-slide-up">
          <div className="flex gap-4 items-center min-w-0">
            {selectedPlace.image ? (
              <img 
                src={selectedPlace.image} 
                alt={selectedPlace.name} 
                className="w-16 h-16 rounded-lg object-cover shrink-0 border border-outline-variant"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-16 h-16 rounded-lg bg-error-container/30 border border-error/20 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-error text-2xl font-fill">warning</span>
              </div>
            )}
            <div className="min-w-0">
              <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider mb-1 ${
                selectedPlace.category === 'scams' 
                  ? 'bg-error-container text-on-error-container' 
                  : 'bg-primary-container/10 text-primary'
              }`}>
                {selectedPlace.priceLabel}
              </span>
              <h3 className="font-bold text-sm text-on-surface truncate">{selectedPlace.name}</h3>
              <p className="text-xs text-on-surface-variant italic truncate mt-0.5">
                "Local Verdict: {selectedPlace.localVerdict}"
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button 
              onClick={() => setSelectedPlace(null)}
              className="p-2 border border-outline-variant rounded-lg text-on-surface-variant hover:bg-stone-50 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
            <button 
              onClick={() => onSelectPlace(selectedPlace)}
              className="px-3.5 py-2 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-primary-container cursor-pointer flex items-center gap-1"
            >
              Details <span className="material-symbols-outlined text-xs">arrow_forward</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="p-8 text-center border-2 border-dashed border-outline-variant rounded-xl bg-stone-50 text-on-surface-variant">
          <span className="material-symbols-outlined text-4xl text-outline mb-2">my_location</span>
          <p className="text-xs font-semibold uppercase tracking-wider">No place selected on map</p>
          <p className="text-[11px] text-stone-400 mt-1">Tap any pin above to trigger the RoamSync detector overlay.</p>
        </div>
      )}
    </div>
  );
};
