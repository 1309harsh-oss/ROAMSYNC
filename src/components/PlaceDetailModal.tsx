import React, { useState, useEffect, useRef } from 'react';
import { Place } from '../types';
import { CurrencyConverter } from './CurrencyConverter';

interface PlaceDetailModalProps {
  place: Place;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (place: Place) => void;
}

export const PlaceDetailModal: React.FC<PlaceDetailModalProps> = ({
  place,
  isSaved,
  onClose,
  onToggleSave
}) => {
  const [query, setQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reset chat history when active place changes
    setChatHistory([
      {
        role: 'assistant',
        text: `Namaste! I am your local guide for ${place.name}. Ask me any local hacks, bargaining guidelines, safety questions, or travel advice about this spot!`
      }
    ]);
  }, [place]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isLoading]);

  const handleAskAI = async (textToSend: string) => {
    if (!textToSend.trim()) return;
    
    const userMessage = textToSend.trim();
    setQuery('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/place-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          placeName: place.name,
          query: userMessage,
          address: place.address,
          description: place.detailDescription
        })
      });
      const data = await response.json();
      
      setChatHistory(prev => [...prev, { role: 'assistant', text: data.text || 'Sorry, I couldn\'t fetch details right now. Check your internet connection!' }]);
    } catch (err) {
      console.error(err);
      setChatHistory(prev => [...prev, { role: 'assistant', text: 'Error: Could not reach the server. Please verify if your development server is online!' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    { label: '🚇 How to get here by Metro?', query: 'How do I get to this place using the Delhi Metro? Which is the nearest station?' },
    { label: '🚨 Common local scams here?', query: 'Are there any known tourist traps or scams to watch out for at or near this specific place?' },
    { label: '🍽️ Must-try items/spots?', query: 'What is the absolute best thing to try, order, or see at this location?' }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex justify-end">
      {/* Click outside backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer content */}
      <div className="relative w-full max-w-xl bg-surface h-full flex flex-col shadow-2xl overflow-hidden animate-slide-in">
        {/* Header toolbar */}
        <div className="sticky top-0 z-10 flex justify-between items-center px-6 py-4 bg-white border-b border-outline-variant shadow-xs">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-2xl font-fill">explore</span>
            <span className="font-bold text-lg text-primary tracking-tight">RoamSync Secret Logs</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onToggleSave(place)}
              className="p-2 hover:bg-stone-100 rounded-full text-on-surface-variant transition-colors cursor-pointer"
              title={isSaved ? "Saved" : "Save Place"}
            >
              <span 
                className="material-symbols-outlined text-2xl"
                style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
              >
                bookmark
              </span>
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-stone-100 rounded-full text-on-surface-variant transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </div>
        </div>

        {/* Scrollable details */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Image banner */}
          <div className="relative rounded-2xl overflow-hidden h-64 bg-stone-100 shadow-sm">
            {place.image ? (
              <img 
                src={place.image} 
                alt={place.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-stone-400">
                <span className="material-symbols-outlined text-5xl">image</span>
              </div>
            )}
            <div className="absolute bottom-4 left-4 bg-black/70 text-white backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm font-semibold">location_on</span>
              {place.distance} Away
            </div>
          </div>

          {/* Title & Metadata */}
          <div className="space-y-2">
            <div className="flex justify-between items-start gap-4">
              <h2 className="text-2xl font-bold text-on-surface tracking-tight leading-tight">{place.name}</h2>
            </div>
            
            <p className="text-xs text-on-surface-variant font-medium flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">map</span>
              {place.address}
            </p>

            {/* Safety Assessment Rating */}
            <div className="flex items-center gap-4 py-2 border-y border-outline-variant/60 my-2">
              <div>
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest block">Safety Assessment</span>
                <div className="flex items-center gap-1 mt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span 
                      key={i} 
                      className="material-symbols-outlined text-lg"
                      style={{ 
                        color: i < Math.floor(place.safetyRating) ? '#1E4620' : '#c2c9bd',
                        fontVariationSettings: "'FILL' 1" 
                      }}
                    >
                      shield
                    </span>
                  ))}
                  <span className="text-xs font-bold text-on-surface ml-1">{place.safetyRating} / 5.0</span>
                </div>
              </div>
              <div className="border-l border-outline-variant h-8"></div>
              <div>
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest block">Budget category</span>
                <span className="text-xs font-semibold bg-primary-container/10 text-primary px-2 py-0.5 rounded-full inline-block mt-0.5">
                  {place.priceLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Currency Conversion Tool */}
          <CurrencyConverter place={place} />

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-primary uppercase tracking-wider">Historical Context & Intel</h4>
            <p className="text-sm text-on-surface-variant leading-relaxed">{place.detailDescription}</p>
          </div>

          {/* Expert local tips & tactics checklist */}
          <div className="bg-primary-container/5 border border-primary-container/30 rounded-xl p-5 space-y-3">
            <h4 className="text-sm font-bold text-primary flex items-center gap-1.5 uppercase tracking-wider">
              <span className="material-symbols-outlined text-lg font-fill">verified_user</span>
              Local Safety Hacks & Pro Tips
            </h4>
            <ul className="space-y-2.5">
              {place.tips.map((tip, idx) => (
                <li key={idx} className="flex gap-2.5 items-start">
                  <span className="material-symbols-outlined text-primary text-sm mt-0.5 shrink-0 font-fill">check_circle</span>
                  <span className="text-xs text-on-surface-variant leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Gemini AI Expert Assistant */}
          <div className="border border-outline-variant rounded-xl overflow-hidden bg-white flex flex-col shadow-xs">
            <div className="bg-gradient-to-r from-primary to-primary-container text-white px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-lg animate-pulse">mode_comment</span>
                <span className="text-xs font-bold uppercase tracking-wider">Ask Delhi AI Companion</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="text-[10px] font-semibold tracking-wider uppercase text-emerald-400">Gemini Online</span>
              </div>
            </div>

            {/* Chat Messages Log */}
            <div className="p-4 h-64 overflow-y-auto space-y-3 bg-stone-50/50 flex flex-col">
              {chatHistory.map((msg, i) => (
                <div 
                  key={i} 
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-secondary-container text-on-secondary-container self-end rounded-br-none' 
                      : 'bg-stone-200/80 text-on-surface self-start rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              {isLoading && (
                <div className="bg-stone-200/50 text-on-surface rounded-2xl p-3 text-xs self-start rounded-bl-none flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  <span className="italic text-[11px] text-stone-500 ml-1">AI Guide is writing...</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompt Suggesters */}
            <div className="p-3 bg-stone-50 border-t border-outline-variant flex flex-wrap gap-2">
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAskAI(p.query)}
                  disabled={isLoading}
                  className="px-2.5 py-1.5 bg-white border border-outline-variant rounded-lg text-[10px] font-medium text-on-surface-variant hover:border-primary hover:text-primary transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <div className="flex border-t border-outline-variant">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAskAI(query)}
                disabled={isLoading}
                placeholder={`Ask about ${place.name}...`}
                className="flex-1 px-4 py-3 text-xs border-0 focus:ring-0 focus:outline-hidden"
              />
              <button
                onClick={() => handleAskAI(query)}
                disabled={isLoading || !query.trim()}
                className="px-4 bg-primary text-white hover:bg-primary-container transition-colors font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1 shrink-0 disabled:opacity-40 cursor-pointer"
              >
                Ask <span className="material-symbols-outlined text-sm font-semibold">send</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
