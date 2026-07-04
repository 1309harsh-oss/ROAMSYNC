import React, { useState } from 'react';
import { LocationId, ScamReport } from '../types';

interface ReportScamModalProps {
  onClose: () => void;
  onSubmit: (newScam: any) => void;
  activeLocationId: LocationId;
}

export const ReportScamModal: React.FC<ReportScamModalProps> = ({
  onClose,
  onSubmit,
  activeLocationId
}) => {
  const [title, setTitle] = useState('');
  const [locationId, setLocationId] = useState<LocationId>(activeLocationId);
  const [scamType, setScamType] = useState<'Unlicensed Guide' | 'Overpricing' | 'Fake Ticket' | 'Transport Scam' | 'Other'>('Unlicensed Guide');
  const [distance, setDistance] = useState('0.5km');
  const [description, setDescription] = useState('');
  const [advice, setAdvice] = useState('');
  
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<any | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !advice.trim()) return;

    setIsAuditing(true);

    try {
      // Fetch AI Audit from our backend
      const response = await fetch('/api/gemini/audit-scam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          scamType
        })
      });
      const data = await response.json();
      
      setAuditResult(data);

      // Delay briefly so the user can see the AI security analysis complete!
      setTimeout(() => {
        const customPlaceObject = {
          id: `scam-user-${Date.now()}`,
          name: title,
          locationId: locationId,
          category: 'scams',
          priceLabel: `${data.threatLevel || 'High'} Threat`,
          distance: distance,
          localVerdict: data.localSafetyTip || advice,
          detailDescription: description,
          coordinate: { x: 30 + Math.random() * 40, y: 30 + Math.random() * 40 }, // Place randomly on our vector map
          iconName: 'warning',
          tips: [advice, 'Reported by local user community', `Verified Threat Assessment: ${data.threatLevel} (${data.confidence}% confidence)`],
          safetyRating: data.threatLevel === 'High' ? 1.0 : data.threatLevel === 'Medium' ? 2.5 : 3.5,
          address: `${locationId === 'cp' ? 'Connaught Place' : locationId === 'hkv' ? 'Hauz Khas Village' : 'Chandni Chowk'}, New Delhi`
        };

        onSubmit(customPlaceObject);
        setIsAuditing(false);
      }, 3500);

    } catch (err) {
      console.error(err);
      setIsAuditing(false);
      
      // Submit without AI audit in case of connection failure
      const fallbackPlace = {
        id: `scam-user-${Date.now()}`,
        name: title,
        locationId: locationId,
        category: 'scams',
        priceLabel: 'Unverified Threat',
        distance: distance,
        localVerdict: advice,
        detailDescription: description,
        coordinate: { x: 30 + Math.random() * 40, y: 30 + Math.random() * 40 },
        iconName: 'warning',
        tips: [advice, 'Submitted by local traveler'],
        safetyRating: 2.0,
        address: 'New Delhi'
      };
      onSubmit(fallbackPlace);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      {/* Click outside to close (disabled while auditing) */}
      {!isAuditing && <div className="absolute inset-0" onClick={onClose} />}

      <div className="relative w-full max-w-lg bg-surface rounded-2xl shadow-2xl overflow-hidden border border-outline-variant animate-scale-up z-10">
        
        {/* Loading / Auditing Overlay */}
        {isAuditing && (
          <div className="absolute inset-0 bg-white/95 z-20 flex flex-col items-center justify-center p-8 text-center space-y-6">
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <span className="material-symbols-outlined text-primary text-3xl font-fill absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse">
                shield
              </span>
            </div>
            
            <div className="space-y-2 max-w-md">
              <h3 className="font-bold text-lg text-primary tracking-tight">RoamSync Guard AI Audit Active</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                We are feeding this scam report to the **Gemini 3.5 Security Model**. It is analyzing the language pattern, threat severity, and drafting real-time defensive tactics...
              </p>
            </div>

            {auditResult && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 w-full animate-fade-in space-y-2">
                <div className="flex items-center gap-1.5 justify-center text-emerald-800 font-bold text-xs">
                  <span className="material-symbols-outlined text-sm font-fill">verified</span>
                  AUDIT COMPLETED SECURELY
                </div>
                <p className="text-stone-700 text-xs italic">
                  "Threat Level: <strong className="text-error">{auditResult.threatLevel}</strong> ({auditResult.confidence}% Confidence). Safety Tip Generated successfully."
                </p>
              </div>
            )}
          </div>
        )}

        {/* Modal Header */}
        <div className="flex justify-between items-center px-6 py-4 bg-white border-b border-outline-variant">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-error text-2xl font-fill">warning</span>
            <h2 className="font-bold text-lg text-primary tracking-tight">Report Local Scam / Incident</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-stone-100 rounded-full text-on-surface-variant transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="bg-error-container/30 border border-error-container p-3.5 rounded-lg flex gap-2.5">
            <span className="material-symbols-outlined text-error text-lg mt-0.5 shrink-0 font-fill">info</span>
            <p className="text-[11px] text-on-error-container leading-relaxed">
              <strong>Keep Delhi Safe:</strong> Help other backpackers and travelers avoid traps. Your report will be analyzed by AI and plotted on the active maps.
            </p>
          </div>

          {/* Title */}
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-primary uppercase tracking-wider">Incident / Scam Title</label>
            <input 
              type="text" 
              required
              placeholder="e.g. Paharganj Tourist Agency Loop"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 border border-outline-variant rounded-xl text-xs focus:ring-1 focus:ring-primary focus:border-primary bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Location */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-primary uppercase tracking-wider">Active Sector</label>
              <select
                value={locationId}
                onChange={(e) => setLocationId(e.target.value as LocationId)}
                className="w-full px-4 py-3 border border-outline-variant rounded-xl text-xs focus:ring-1 focus:ring-primary bg-white"
              >
                <option value="cp">Connaught Place</option>
                <option value="hkv">Hauz Khas Village</option>
                <option value="cc">Chandni Chowk</option>
              </select>
            </div>

            {/* Scam Type */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-primary uppercase tracking-wider">Scam Category</label>
              <select
                value={scamType}
                onChange={(e) => setScamType(e.target.value as any)}
                className="w-full px-4 py-3 border border-outline-variant rounded-xl text-xs focus:ring-1 focus:ring-primary bg-white"
              >
                <option value="Unlicensed Guide">Unlicensed Guide</option>
                <option value="Overpricing">Overpricing</option>
                <option value="Fake Ticket">Fake Ticket</option>
                <option value="Transport Scam">Transport Scam</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Distance */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-primary uppercase tracking-wider">Distance from Center</label>
              <input 
                type="text" 
                required
                placeholder="e.g., 0.5km, 1.5km"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                className="w-full px-4 py-3 border border-outline-variant rounded-xl text-xs focus:ring-1 focus:ring-primary focus:border-primary bg-white"
              />
            </div>
            {/* Date Tag */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-primary uppercase tracking-wider">Date tag</label>
              <input 
                type="text" 
                disabled
                value="Today (Just now)"
                className="w-full px-4 py-3 border border-outline-variant/50 rounded-xl text-xs bg-stone-100 text-stone-500"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-primary uppercase tracking-wider">Describe the Scam (for AI Audit)</label>
            <textarea 
              rows={3}
              required
              placeholder="Explain how the scam starts, what the scammers say, and how they extract money..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 border border-outline-variant rounded-xl text-xs focus:ring-1 focus:ring-primary focus:border-primary bg-white resize-none"
            />
          </div>

          {/* Safety Advice */}
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-primary uppercase tracking-wider">Safety Advice / Escape Tactic</label>
            <textarea 
              rows={2}
              required
              placeholder="What should travelers say or do to escape or decline this safely?"
              value={advice}
              onChange={(e) => setAdvice(e.target.value)}
              className="w-full px-4 py-3 border border-outline-variant rounded-xl text-xs focus:ring-1 focus:ring-primary focus:border-primary bg-white resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-outline-variant rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-stone-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 bg-error text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:opacity-95 transition-opacity cursor-pointer flex items-center justify-center gap-1"
            >
              Run AI Security Audit <span className="material-symbols-outlined text-sm">shield</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
