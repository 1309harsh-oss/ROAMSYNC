import React from 'react';
import { Place } from '../types';

interface PlaceCardProps {
  place: Place;
  isSaved: boolean;
  onSelect: (place: Place) => void;
  onToggleSave: (e: React.MouseEvent, place: Place) => void;
  onReportIncident?: (e: React.MouseEvent) => void;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({
  place,
  isSaved,
  onSelect,
  onToggleSave,
  onReportIncident
}) => {
  const isScam = place.category === 'scams';

  if (isScam) {
    return (
      <article 
        id={`place-card-${place.id}`}
        className="bg-inverse-surface rounded-xl border-2 border-error overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300 flex flex-col justify-between"
      >
        <div className="p-4 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-full bg-error/20 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-error text-3xl font-fill">warning</span>
            </div>
            <div>
              <h3 className="font-title-md text-title-md font-semibold text-white leading-snug">{place.name}</h3>
              <p className="text-error-container text-xs font-semibold tracking-wider uppercase mt-1">
                {place.distance} away
              </p>
            </div>
          </div>
          
          <div className="bg-black/30 p-4 rounded-lg">
            <p className="font-body-sm text-sm text-inverse-on-surface leading-relaxed italic">
              "Local Verdict: {place.localVerdict}"
            </p>
          </div>
        </div>

        <div className="p-4 pt-0">
          <div className="flex gap-2">
            <button 
              id={`btn-view-${place.id}`}
              onClick={() => onSelect(place)}
              className="flex-1 py-2.5 bg-neutral-800 text-stone-200 border border-neutral-700 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-neutral-700 transition-colors cursor-pointer"
            >
              Learn Tactics
            </button>
            <button 
              id={`btn-report-${place.id}`}
              onClick={(e) => {
                e.stopPropagation();
                if (onReportIncident) onReportIncident(e);
              }}
              className="flex-1 py-2.5 bg-error text-white rounded-lg text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity active:scale-95 cursor-pointer"
            >
              Report Scam
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article 
      id={`place-card-${place.id}`}
      onClick={() => onSelect(place)}
      className="bg-white rounded-xl border border-outline-variant overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300 group cursor-pointer flex flex-col"
    >
      <div className="h-48 overflow-hidden relative bg-stone-100 shrink-0">
        {place.image ? (
          <img 
            src={place.image} 
            alt={place.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-stone-100 text-stone-400">
            <span className="material-symbols-outlined text-4xl">image</span>
          </div>
        )}
        
        {/* Floating Category Badge */}
        <span className="absolute top-3 left-3 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-sm">
          {place.priceLabel}
        </span>

        {/* Floating Save Button */}
        <button 
          id={`btn-save-${place.id}`}
          onClick={(e) => onToggleSave(e, place)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-white transition-all shadow-sm active:scale-90 cursor-pointer"
        >
          <span 
            className="material-symbols-outlined text-lg transition-colors duration-200"
            style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
          >
            bookmark
          </span>
        </button>
      </div>

      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-title-md text-title-md font-semibold text-on-surface group-hover:text-primary transition-colors leading-snug">
            {place.name}
          </h3>
          <div className="flex items-center text-primary shrink-0 bg-primary-container/10 px-2 py-0.5 rounded-full">
            <span className="material-symbols-outlined text-sm font-semibold">near_me</span>
            <span className="text-[11px] font-bold ml-1">{place.distance}</span>
          </div>
        </div>

        <div className="flex items-start gap-2 p-3 bg-surface-container-low rounded-lg border-l-4 border-primary mt-auto">
          <span className="material-symbols-outlined text-primary text-lg mt-0.5 shrink-0">
            {place.iconName || 'verified'}
          </span>
          <p className="text-xs text-on-surface-variant font-medium leading-relaxed italic">
            "Local Verdict: {place.localVerdict}"
          </p>
        </div>
      </div>
    </article>
  );
};
