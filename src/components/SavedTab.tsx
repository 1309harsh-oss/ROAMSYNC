import React from 'react';
import { Place } from '../types';
import { PlaceCard } from './PlaceCard';

interface SavedTabProps {
  savedPlaces: Place[];
  onSelectPlace: (place: Place) => void;
  onToggleSave: (e: React.MouseEvent, place: Place) => void;
  onGoToExplore: () => void;
}

export const SavedTab: React.FC<SavedTabProps> = ({
  savedPlaces,
  onSelectPlace,
  onToggleSave,
  onGoToExplore
}) => {
  if (savedPlaces.length === 0) {
    return (
      <div className="px-margin-mobile py-16 text-center max-w-md mx-auto space-y-6">
        <div className="w-24 h-24 rounded-full bg-primary-container/10 flex items-center justify-center mx-auto text-primary">
          <span className="material-symbols-outlined text-5xl font-fill" style={{ fontVariationSettings: "'FILL' 1" }}>
            bookmark
          </span>
        </div>
        
        <div className="space-y-2">
          <h3 className="font-bold text-lg text-primary tracking-tight">Your Secret Logs are Empty</h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            While exploring Delhi, tap the bookmark icon on any card to save secret coordinates, safety ratings, and custom tactical guide logs offline.
          </p>
        </div>

        <button
          onClick={onGoToExplore}
          className="px-6 py-3 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-primary-container transition-colors active:scale-95 cursor-pointer shadow-sm"
        >
          Begin Exploring Delhi
        </button>
      </div>
    );
  }

  return (
    <div className="px-margin-mobile space-y-4">
      <div className="flex justify-between items-center pb-2 border-b border-outline-variant/60">
        <span className="text-[11px] font-bold text-primary uppercase tracking-widest">Saved Logs</span>
        <span className="text-[10px] font-bold bg-primary-container/20 text-primary px-2.5 py-1 rounded-full">
          {savedPlaces.length} spot{savedPlaces.length > 1 ? 's' : ''} saved
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {savedPlaces.map((place) => (
          <PlaceCard
            key={place.id}
            place={place}
            isSaved={true}
            onSelect={onSelectPlace}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
    </div>
  );
};
