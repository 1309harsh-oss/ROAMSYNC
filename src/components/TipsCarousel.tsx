import React, { useState, useEffect } from 'react';

interface Tip {
  id: number;
  category: string;
  badgeColor: string; // Tailwind classes for badge bg/text
  icon: string;
  title: string;
  content: string;
}

const DELHI_TIPS: Tip[] = [
  {
    id: 1,
    category: 'TRANSIT SECURITY',
    badgeColor: 'bg-amber-100 text-amber-800 border border-amber-200',
    icon: 'directions_cab',
    title: 'Negotiate rickshaw prices beforehand',
    content: 'Always insist on the fare meter. If they refuse, agree on a fixed price *before* stepping inside, or use trusted ride-hailing apps (Uber, Ola) to avoid the tourist markup.'
  },
  {
    id: 2,
    category: 'HEALTH & HYGIENE',
    badgeColor: 'bg-blue-100 text-blue-800 border border-blue-200',
    icon: 'water_drop',
    title: 'Strictly avoid drinking tap water',
    content: 'Stick exclusively to sealed bottled mineral water. Double-check that the cap seal is completely unbroken, and avoid raw ice cubes or salads washed in unfiltered water.'
  },
  {
    id: 3,
    category: 'SCAM PREVENTION',
    badgeColor: 'bg-error-container text-on-error-container border border-error/20',
    icon: 'gpp_bad',
    title: 'Ignore "Office Closed" street touts',
    content: 'Touts near Connaught Place may falsely claim official tourist offices or railway booking centers are "permanently closed" to redirect you to high-commission private agencies.'
  },
  {
    id: 4,
    category: 'METRO GUIDANCE',
    badgeColor: 'bg-emerald-100 text-emerald-800 border border-emerald-200',
    icon: 'subway',
    title: 'Utilize the Delhi Metro network',
    content: 'It is incredibly fast, clean, and safe. Every train features a dedicated ladies-only carriage at the front, marked with bright pink platform signs.'
  },
  {
    id: 5,
    category: 'CULINARY PROTOCOL',
    badgeColor: 'bg-rose-100 text-rose-800 border border-rose-200',
    icon: 'restaurant',
    title: 'The high-turnover street food rule',
    content: 'Eat street delicacies only from vendors surrounded by active, bustling local crowds. High turnover ensures the ingredients are fresh and cooked fully in front of you.'
  },
  {
    id: 6,
    category: 'TACTICAL BARGAINING',
    badgeColor: 'bg-purple-100 text-purple-800 border border-purple-200',
    icon: 'payments',
    title: 'Establish your bazaar baseline',
    content: 'In flea markets like Janpath or Chandni Chowk, counter-offer around 30% to 40% of the seller\'s initial quote, and slowly negotiate upwards with polite composure.'
  }
];

export const TipsCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % DELHI_TIPS.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + DELHI_TIPS.length) % DELHI_TIPS.length);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % DELHI_TIPS.length);
  };

  const handleDotClick = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  const activeTip = DELHI_TIPS[currentIndex];

  return (
    <div 
      className="mx-margin-mobile bg-white rounded-2xl border border-outline-variant p-5 shadow-soft relative overflow-hidden group transition-all hover:shadow-hover"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Dynamic Background Pattern */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 rounded-full bg-primary-container/15 blur-2xl pointer-events-none" />
      
      {/* Content wrapper with fixed height to prevent page layout shift */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 min-h-[120px] md:min-h-[80px]">
        {/* Left Side: Category Badge & Icon */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-12 h-12 rounded-xl bg-primary-container/30 border border-primary/10 flex items-center justify-center text-primary shadow-2xs">
            <span className="material-symbols-outlined text-2xl font-fill" style={{ fontVariationSettings: "'FILL' 1" }}>
              {activeTip.icon}
            </span>
          </div>
        </div>

        {/* Center: Text Details */}
        <div className="flex-1 space-y-1.5 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest ${activeTip.badgeColor}`}>
              {activeTip.category}
            </span>
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">
              Tip {currentIndex + 1} of {DELHI_TIPS.length}
            </span>
          </div>
          
          <h3 className="font-bold text-sm text-primary tracking-tight truncate leading-snug">
            {activeTip.title}
          </h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            {activeTip.content}
          </p>
        </div>

        {/* Right Side: Navigation Buttons (Desktop visible always, Mobile reveals on hover) */}
        <div className="flex items-center gap-1.5 shrink-0 ml-auto pt-2 md:pt-0">
          <button
            onClick={handlePrev}
            className="p-1.5 rounded-lg border border-outline-variant text-on-surface-variant hover:bg-stone-50 active:scale-95 transition-all cursor-pointer"
            aria-label="Previous safety advice"
          >
            <span className="material-symbols-outlined text-base font-bold leading-none block">chevron_left</span>
          </button>
          <button
            onClick={handleNext}
            className="p-1.5 rounded-lg border border-outline-variant text-on-surface-variant hover:bg-stone-50 active:scale-95 transition-all cursor-pointer"
            aria-label="Next safety advice"
          >
            <span className="material-symbols-outlined text-base font-bold leading-none block">chevron_right</span>
          </button>
        </div>
      </div>

      {/* Slide Indicators / Dots */}
      <div className="flex justify-center gap-1.5 mt-4">
        {DELHI_TIPS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => handleDotClick(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              currentIndex === idx ? 'w-4 bg-primary' : 'w-1.5 bg-outline-variant hover:bg-outline'
            }`}
            aria-label={`Go to advice slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
