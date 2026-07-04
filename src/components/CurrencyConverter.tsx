import React, { useState, useEffect } from 'react';
import { Place } from '../types';

interface Currency {
  code: string;
  symbol: string;
  rateToInr: number; // How many INR per 1 unit of this currency (e.g. 1 USD = 83.5 INR)
  flag: string;
  name: string;
}

const SUPPORTED_CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', rateToInr: 83.5, flag: '🇺🇸', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', rateToInr: 90.2, flag: '🇪🇺', name: 'Euro' },
  { code: 'GBP', symbol: '£', rateToInr: 106.4, flag: '🇬🇧', name: 'British Pound' },
  { code: 'AUD', symbol: 'A$', rateToInr: 56.1, flag: '🇦🇺', name: 'Australian Dollar' },
  { code: 'CAD', symbol: 'C$', rateToInr: 61.2, flag: '🇨🇦', name: 'Canadian Dollar' },
  { code: 'SGD', symbol: 'S$', rateToInr: 62.0, flag: '🇸🇬', name: 'Singapore Dollar' }
];

const SURVIVAL_ITEMS = [
  { name: '☕ Street Chai Cup', inrPrice: 15, icon: 'local_cafe' },
  { name: '🥛 Sealed Water Bottle (1L)', inrPrice: 20, icon: 'water_drop' },
  { name: '🚕 Short Auto Rickshaw Ride', inrPrice: 50, icon: 'local_taxi' },
  { name: '🚇 Metro Ride (Average)', inrPrice: 40, icon: 'subway' },
  { name: '🍛 Standard Local Meal', inrPrice: 150, icon: 'restaurant' }
];

interface CurrencyConverterProps {
  place: Place;
}

export const CurrencyConverter: React.FC<CurrencyConverterProps> = ({ place }) => {
  // Determine realistic initial price in INR based on category and tier
  const getInitialPrice = (): number => {
    if (place.category === 'scams') return 1000; // estimated scam damage
    
    const isPremium = place.priceTier === 'premium';
    if (place.category === 'stays') {
      return isPremium ? 4500 : 1200;
    }
    if (place.category === 'food') {
      return isPremium ? 1800 : 250;
    }
    if (place.category === 'gems') {
      return isPremium ? 800 : 150;
    }
    return 500;
  };

  const [inrAmount, setInrAmount] = useState<number>(getInitialPrice());
  const [selectedCode, setSelectedCode] = useState<string>('USD');

  const selectedCurrency = SUPPORTED_CURRENCIES.find(c => c.code === selectedCode) || SUPPORTED_CURRENCIES[0];

  // Convert INR to Home Currency
  const convertedAmount = (inrAmount / selectedCurrency.rateToInr).toFixed(2);

  const handleInrChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setInrAmount(value ? parseInt(value, 10) : 0);
  };

  return (
    <div className="bg-stone-50 border border-outline-variant/60 rounded-2xl p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-outline-variant/40 pb-3">
        <span className="material-symbols-outlined text-primary text-xl font-fill">payments</span>
        <div>
          <h4 className="text-xs font-black text-primary uppercase tracking-wider">Tactical Currency Converter</h4>
          <p className="text-[10px] text-on-surface-variant font-medium">Verify costs in your home currency to avoid tourist surcharges</p>
        </div>
      </div>

      {/* Grid Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Local Currency Input */}
        <div className="space-y-1 bg-white border border-outline-variant rounded-xl p-3 flex flex-col justify-between">
          <label htmlFor="inr-input" className="text-[9px] font-black text-stone-400 uppercase tracking-wider block">Local Cost (INR)</label>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-xs font-black text-primary">₹</span>
            <input
              id="inr-input"
              type="text"
              inputMode="numeric"
              value={inrAmount || ''}
              onChange={handleInrChange}
              placeholder="0"
              className="w-full text-base font-black text-on-surface focus:outline-hidden p-0 border-0 bg-transparent"
            />
          </div>
          <span className="text-[9px] text-stone-400 font-bold block mt-1">Indian Rupees</span>
        </div>

        {/* Home Currency Result & Picker */}
        <div className="space-y-1 bg-primary/5 border border-primary/10 rounded-xl p-3 flex flex-col justify-between relative">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-black text-primary/70 uppercase tracking-wider">Estimated Home Cost</span>
            
            {/* Currency Dropdown Selector */}
            <div className="relative">
              <select
                id="currency-selector"
                value={selectedCode}
                onChange={(e) => setSelectedCode(e.target.value)}
                className="appearance-none pl-2.5 pr-7 py-1 bg-white border border-outline-variant rounded-lg text-[10px] font-black text-primary uppercase tracking-wider cursor-pointer focus:outline-hidden focus:ring-1 focus:ring-primary shadow-2xs"
              >
                {SUPPORTED_CURRENCIES.map(c => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code}
                  </option>
                ))}
              </select>
              <span className="material-symbols-outlined text-[10px] text-primary absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none font-black">
                expand_more
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 mt-1">
            <span className="text-sm font-black text-primary">{selectedCurrency.symbol}</span>
            <span className="text-base font-black text-primary">{convertedAmount}</span>
          </div>
          <span className="text-[9px] text-primary/60 font-bold block mt-1">
            Exchange Rate: 1 {selectedCode} = ₹{selectedCurrency.rateToInr}
          </span>
        </div>
      </div>

      {/* Survival Cost Baseline Index */}
      <div className="space-y-2 pt-2 border-t border-outline-variant/40">
        <span className="text-[9px] font-black text-stone-400 uppercase tracking-widest block">Delhi Survival Price Baseline</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {SURVIVAL_ITEMS.map((item, idx) => {
            const homePrice = (item.inrPrice / selectedCurrency.rateToInr).toFixed(2);
            return (
              <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-white border border-outline-variant/40 text-[11px]">
                <div className="flex items-center gap-1.5 text-on-surface-variant font-medium">
                  <span className="material-symbols-outlined text-[14px] text-primary font-fill" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {item.icon}
                  </span>
                  <span>{item.name}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-on-surface block">₹{item.inrPrice}</span>
                  <span className="text-[9px] font-bold text-stone-400">
                    ~ {selectedCurrency.symbol}{homePrice}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
