import React, { useState } from 'react';
import { locations, initialPlaces } from './data/mockData';
import { LocationId, CategoryId, PriceTier, Place } from './types';
import { PlaceCard } from './components/PlaceCard';
import { PlaceDetailModal } from './components/PlaceDetailModal';
import { ReportScamModal } from './components/ReportScamModal';
import { MapTab } from './components/MapTab';
import { SavedTab } from './components/SavedTab';
import { ProfileTab } from './components/ProfileTab';
import { TipsCarousel } from './components/TipsCarousel';

export default function App() {
  // Navigation & Location States
  const [activeTab, setActiveTab] = useState<'home' | 'map' | 'saved' | 'profile'>('home');
  const [activeLocationId, setActiveLocationId] = useState<LocationId>('cp');
  
  // Search & Filtering States
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [priceTier, setPriceTier] = useState<PriceTier>('affordable');
  const [searchQuery, setSearchQuery] = useState('');

  // Places list state (starts with default, allows adding dynamic reports)
  const [places, setPlaces] = useState<Place[]>(initialPlaces);
  const [savedPlaceIds, setSavedPlaceIds] = useState<string[]>(['cp-kake-di-hatti']); // Seed with one default bookmarked item

  // Modal Dialog states
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [showReportModal, setShowReportModal] = useState(false);

  // Active Location Object
  const currentLocation = locations.find((l) => l.id === activeLocationId) || locations[0];

  // Saved Places helper
  const savedPlaces = places.filter((p) => savedPlaceIds.includes(p.id));

  // Toggle bookmark / save
  const handleToggleSave = (e: React.MouseEvent | null, place: Place) => {
    if (e) e.stopPropagation();
    setSavedPlaceIds((prev) =>
      prev.includes(place.id) ? prev.filter((id) => id !== place.id) : [...prev, place.id]
    );
  };

  const handleToggleSaveNoEvent = (place: Place) => {
    setSavedPlaceIds((prev) =>
      prev.includes(place.id) ? prev.filter((id) => id !== place.id) : [...prev, place.id]
    );
  };

  // Add custom scam reported by user
  const handleAddUserScam = (newUserPlace: Place) => {
    setPlaces((prev) => [newUserPlace, ...prev]);
    setShowReportModal(false);
    setSelectedCategory('scams'); // Auto redirect to scams to see the new item
    setActiveTab('home'); // Bring them back to home
    
    // Jump scroll to cards section
    setTimeout(() => {
      const el = document.getElementById('feed-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Filtered Places for Home feed
  const filteredPlaces = places.filter((place) => {
    // 1. Filter by Active Location
    if (place.locationId !== activeLocationId) return false;

    // 2. Filter by Category
    if (selectedCategory !== 'all') {
      if (selectedCategory === 'food' && place.category !== 'food') return false;
      if (selectedCategory === 'stays' && place.category !== 'stays') return false;
      if (selectedCategory === 'gems' && place.category !== 'gems') return false;
      if (selectedCategory === 'scams' && place.category !== 'scams') return false;
    }

    // 3. Filter by Price Tier (Only for non-scam places, since scams don't have standard pricing)
    if (place.category !== 'scams') {
      if (place.priceTier && place.priceTier !== priceTier) return false;
    }

    // 4. Filter by Search Query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const nameMatch = place.name.toLowerCase().includes(q);
      const verdictMatch = place.localVerdict.toLowerCase().includes(q);
      const descMatch = place.detailDescription.toLowerCase().includes(q);
      const addressMatch = place.address.toLowerCase().includes(q);
      return nameMatch || verdictMatch || descMatch || addressMatch;
    }

    return true;
  });

  return (
    <div className="bg-surface text-on-surface min-h-screen font-sans pb-28">
      {/* Top Header Navigation */}
      <header className="fixed top-0 w-full z-40 bg-surface border-b border-outline-variant/60 shadow-xs px-margin-mobile h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-2xl font-fill">location_on</span>
          <h1 className="font-bold text-xl text-primary tracking-tight">RoamSync</h1>
        </div>
        
        {/* Dynamic City Selector dropdown directly in header */}
        <div className="relative">
          <select
            id="location-switcher"
            value={activeLocationId}
            onChange={(e) => setActiveLocationId(e.target.value as LocationId)}
            className="appearance-none pr-8 pl-3 py-1.5 bg-primary-container text-on-primary-container font-bold text-[11px] uppercase tracking-wider rounded-full border-0 focus:ring-1 focus:ring-primary focus:outline-hidden cursor-pointer shadow-2xs"
          >
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                📍 {loc.name}
              </option>
            ))}
          </select>
          <span className="material-symbols-outlined text-sm text-on-primary-container absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none font-semibold">
            keyboard_arrow_down
          </span>
        </div>
      </header>

      {/* Main Container */}
      <main className="pt-16 max-w-6xl mx-auto space-y-4">
        
        {/* TAB 1: HOME EXPLORE TAB */}
        {activeTab === 'home' && (
          <div className="animate-fade-in space-y-4">
            
            {/* Dynamic Location Title Banner */}
            <section className="relative px-margin-mobile py-8 overflow-hidden border-b border-outline-variant/40 bg-stone-100">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-container/10 to-surface z-0"></div>
              <div className="relative z-10 space-y-4 max-w-3xl">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Active Travel Corridor</p>
                  <h2 className="text-3xl font-black text-on-surface tracking-tight leading-none">{currentLocation.subtitle}</h2>
                  <p className="text-xs text-on-surface-variant leading-relaxed max-w-2xl mt-2">{currentLocation.description}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {currentLocation.tags.map((tag, i) => (
                    <span key={i} className="px-2.5 py-1 bg-white border border-outline-variant rounded-md text-[10px] font-bold text-primary uppercase tracking-wider shadow-2xs">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Manual Search Bar */}
                <div className="relative max-w-xl shadow-xs">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-lg">search</span>
                  <input
                    id="search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-10 py-3.5 rounded-xl border border-outline-variant bg-white focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden text-xs font-semibold placeholder:text-stone-400 text-on-surface transition-all"
                    placeholder="Search secret spots, cheap food, scams..."
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-lg">close</span>
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* General Safety Tips Carousel */}
            <TipsCarousel />

            {/* Horizontal Category Filter Ribbon */}
            <nav className="flex overflow-x-auto gap-2.5 px-margin-mobile py-3.5 custom-scrollbar sticky top-16 bg-surface/95 backdrop-blur-md z-30 border-b border-outline-variant/40">
              <button
                id="cat-all"
                onClick={() => setSelectedCategory('all')}
                className={`flex-none px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-stone-200/80 text-on-surface-variant hover:bg-stone-200'
                }`}
              >
                All Secrets
              </button>
              <button
                id="cat-food"
                onClick={() => setSelectedCategory('food')}
                className={`flex-none px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'food'
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-stone-200/80 text-on-surface-variant hover:bg-stone-200'
                }`}
              >
                Food/Cafes
              </button>
              <button
                id="cat-stays"
                onClick={() => setSelectedCategory('stays')}
                className={`flex-none px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'stays'
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-stone-200/80 text-on-surface-variant hover:bg-stone-200'
                }`}
              >
                Stays
              </button>
              <button
                id="cat-gems"
                onClick={() => setSelectedCategory('gems')}
                className={`flex-none px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'gems'
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-stone-200/80 text-on-surface-variant hover:bg-stone-200'
                }`}
              >
                Hidden Gems
              </button>
              <button
                id="cat-scams"
                onClick={() => setSelectedCategory('scams')}
                className={`flex-none px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border border-error/20 ${
                  selectedCategory === 'scams'
                    ? 'bg-error text-white shadow-sm'
                    : 'bg-error-container/40 text-error hover:bg-error-container/60'
                }`}
              >
                Avoid/Scam Alerts
              </button>
            </nav>

            {/* Segmented Budget / Price Toggle Switch (hidden if only showing scams) */}
            {selectedCategory !== 'scams' && (
              <div className="flex justify-center px-margin-mobile pt-2">
                <div className="bg-stone-200/80 p-1.5 rounded-full flex w-full max-w-xs relative border border-outline-variant/40 shadow-2xs">
                  {/* Sliding pill indicator */}
                  <div
                    className={`absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-6px)] bg-primary rounded-full transition-transform duration-300 ${
                      priceTier === 'premium' ? 'translate-x-full' : 'translate-x-0'
                    }`}
                  />
                  <button
                    onClick={() => setPriceTier('affordable')}
                    className={`flex-1 py-1.5 z-10 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer text-center ${
                      priceTier === 'affordable' ? 'text-white' : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Affordable
                  </button>
                  <button
                    onClick={() => setPriceTier('premium')}
                    className={`flex-1 py-1.5 z-10 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer text-center ${
                      priceTier === 'premium' ? 'text-white' : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Premium
                  </button>
                </div>
              </div>
            )}

            {/* Quick Warning Bar */}
            {selectedCategory === 'all' && (
              <div className="mx-margin-mobile bg-error-container/40 border border-error-container p-3.5 rounded-xl flex items-center justify-between gap-4">
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-error text-xl shrink-0 font-fill">warning</span>
                  <div>
                    <h4 className="font-bold text-xs text-on-error-container">Scam & Danger Levels Active</h4>
                    <p className="text-[11px] text-on-error-container/80 leading-relaxed mt-0.5">
                      Unlicensed travel touts and shoe-polish spillage tricks reported within CP circles today. Walk with composure.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowReportModal(true)}
                  className="px-3 py-1.5 bg-error text-white text-[10px] font-bold uppercase tracking-wider rounded-lg hover:opacity-90 active:scale-95 transition-all shrink-0 cursor-pointer"
                >
                  Report Scam
                </button>
              </div>
            )}

            {/* Feed Cards Grid */}
            <section id="feed-section" className="px-margin-mobile space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-outline-variant/60">
                <span className="text-[11px] font-bold text-primary uppercase tracking-widest">Active Intelligence Feed</span>
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">
                  {filteredPlaces.length} record{filteredPlaces.length > 1 ? 's' : ''} detected
                </span>
              </div>

              {filteredPlaces.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                  {filteredPlaces.map((place) => (
                    <PlaceCard
                      key={place.id}
                      place={place}
                      isSaved={savedPlaceIds.includes(place.id)}
                      onSelect={(p) => setSelectedPlace(p)}
                      onToggleSave={handleToggleSave}
                      onReportIncident={() => setShowReportModal(true)}
                    />
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center border-2 border-dashed border-outline-variant rounded-2xl bg-white space-y-3">
                  <span className="material-symbols-outlined text-4xl text-outline">search_off</span>
                  <h4 className="font-bold text-sm text-primary uppercase tracking-wider">No Secret Coordinates Found</h4>
                  <p className="text-xs text-stone-400 max-w-sm mx-auto leading-relaxed">
                    We couldn't detect any active logs for "{searchQuery}" matching your current budget or category settings. Try clearing filters!
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="px-4 py-2 bg-stone-100 border border-outline-variant rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-stone-200 transition-colors cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </section>
          </div>
        )}

        {/* TAB 2: MAP VIEW TAB */}
        {activeTab === 'map' && (
          <div className="animate-fade-in space-y-4 pt-4">
            <div className="px-margin-mobile">
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest block">Geographic Sat-Radar</span>
              <h2 className="text-2xl font-black text-on-surface tracking-tight leading-none mt-1">
                {currentLocation.name} Active Map
              </h2>
              <p className="text-xs text-on-surface-variant leading-relaxed mt-1.5">
                Interact with the vector spatial grid to review local scams, verified cafes, and boutique hostels in high-contrast overlay.
              </p>
            </div>

            <MapTab
              locationId={activeLocationId}
              places={places}
              onSelectPlace={(p) => setSelectedPlace(p)}
            />
          </div>
        )}

        {/* TAB 3: SAVED (BOOKMARKED) COORDINATES */}
        {activeTab === 'saved' && (
          <div className="animate-fade-in space-y-4 pt-4">
            <div className="px-margin-mobile">
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest block">Your Personal Cache</span>
              <h2 className="text-2xl font-black text-on-surface tracking-tight leading-none mt-1">
                Offline Security Logs
              </h2>
              <p className="text-xs text-on-surface-variant leading-relaxed mt-1.5">
                Review your saved Delhi points of interest, food ordering tips, and emergency exit instructions.
              </p>
            </div>

            <SavedTab
              savedPlaces={savedPlaces}
              onSelectPlace={(p) => setSelectedPlace(p)}
              onToggleSave={handleToggleSave}
              onGoToExplore={() => setActiveTab('home')}
            />
          </div>
        )}

        {/* TAB 4: PROFILE & GLOBAL AI CHAT */}
        {activeTab === 'profile' && (
          <div className="animate-fade-in space-y-4 pt-4">
            <div className="px-margin-mobile">
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest block">Security Dashboard</span>
              <h2 className="text-2xl font-black text-on-surface tracking-tight leading-none mt-1">
                Traveler Dossier & AI Companion
              </h2>
            </div>

            <ProfileTab
              userEmail="vloggerpankaj0@gmail.com"
              totalSaved={savedPlaces.length}
            />
          </div>
        )}
      </main>

      {/* Persistent Bottom Tabbed Navigation */}
      <nav className="fixed bottom-0 w-full z-40 bg-surface border-t border-outline-variant/60 shadow-lg flex justify-around items-center h-20 pb-safe">
        <button
          id="tab-home"
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeTab === 'home'
              ? 'bg-primary text-white scale-105 shadow-sm'
              : 'text-on-surface-variant hover:text-on-surface active:scale-95'
          }`}
        >
          <span 
            className="material-symbols-outlined text-xl"
            style={{ fontVariationSettings: activeTab === 'home' ? "'FILL' 1" : "'FILL' 0" }}
          >
            home
          </span>
          <span className="text-[10px] font-bold tracking-wider mt-1">Home</span>
        </button>

        <button
          id="tab-map"
          onClick={() => setActiveTab('map')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeTab === 'map'
              ? 'bg-primary text-white scale-105 shadow-sm'
              : 'text-on-surface-variant hover:text-on-surface active:scale-95'
          }`}
        >
          <span 
            className="material-symbols-outlined text-xl"
            style={{ fontVariationSettings: activeTab === 'map' ? "'FILL' 1" : "'FILL' 0" }}
          >
            map
          </span>
          <span className="text-[10px] font-bold tracking-wider mt-1">Map</span>
        </button>

        <button
          id="tab-saved"
          onClick={() => setActiveTab('saved')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeTab === 'saved'
              ? 'bg-primary text-white scale-105 shadow-sm'
              : 'text-on-surface-variant hover:text-on-surface active:scale-95'
          }`}
        >
          <span 
            className="material-symbols-outlined text-xl"
            style={{ fontVariationSettings: activeTab === 'saved' ? "'FILL' 1" : "'FILL' 0" }}
          >
            bookmark
          </span>
          <span className="text-[10px] font-bold tracking-wider mt-1">Saved</span>
        </button>

        <button
          id="tab-profile"
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeTab === 'profile'
              ? 'bg-primary text-white scale-105 shadow-sm'
              : 'text-on-surface-variant hover:text-on-surface active:scale-95'
          }`}
        >
          <span 
            className="material-symbols-outlined text-xl"
            style={{ fontVariationSettings: activeTab === 'profile' ? "'FILL' 1" : "'FILL' 0" }}
          >
            person
          </span>
          <span className="text-[10px] font-bold tracking-wider mt-1">Profile</span>
        </button>
      </nav>

      {/* DETAIL DRAWER MODAL */}
      {selectedPlace && (
        <PlaceDetailModal
          place={selectedPlace}
          isSaved={savedPlaceIds.includes(selectedPlace.id)}
          onClose={() => setSelectedPlace(null)}
          onToggleSave={handleToggleSaveNoEvent}
        />
      )}

      {/* REPORT SCAM DIALOG MODAL */}
      {showReportModal && (
        <ReportScamModal
          onClose={() => setShowReportModal(false)}
          onSubmit={handleAddUserScam}
          activeLocationId={activeLocationId}
        />
      )}
    </div>
  );
}
