import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const SCAM_TREND_DATA = [
  { day: 'Sat', 'Shoe Polish': 4, 'Office Redirect': 7, 'Overcharged Auto': 8, 'Commission Tout': 6 },
  { day: 'Sun', 'Shoe Polish': 5, 'Office Redirect': 9, 'Overcharged Auto': 11, 'Commission Tout': 8 },
  { day: 'Mon', 'Shoe Polish': 2, 'Office Redirect': 5, 'Overcharged Auto': 6, 'Commission Tout': 4 },
  { day: 'Tue', 'Shoe Polish': 3, 'Office Redirect': 4, 'Overcharged Auto': 7, 'Commission Tout': 5 },
  { day: 'Wed', 'Shoe Polish': 2, 'Office Redirect': 6, 'Overcharged Auto': 5, 'Commission Tout': 3 },
  { day: 'Thu', 'Shoe Polish': 4, 'Office Redirect': 8, 'Overcharged Auto': 9, 'Commission Tout': 5 },
  { day: 'Fri', 'Shoe Polish': 6, 'Office Redirect': 10, 'Overcharged Auto': 12, 'Commission Tout': 9 },
];

const SCAM_COLORS = {
  'Shoe Polish': '#BA1A1A',        // Red
  'Office Redirect': '#D97706',    // Amber
  'Overcharged Auto': '#0052FE',   // Electric Blue
  'Commission Tout': '#6B21A8'     // Purple
};

export const ScamTrendChart: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Calculate stats
  const totalIncidents = SCAM_TREND_DATA.reduce((acc, curr) => {
    return acc + curr['Shoe Polish'] + curr['Office Redirect'] + curr['Overcharged Auto'] + curr['Commission Tout'];
  }, 0);

  const categoryTotals = {
    'Shoe Polish': SCAM_TREND_DATA.reduce((acc, curr) => acc + curr['Shoe Polish'], 0),
    'Office Redirect': SCAM_TREND_DATA.reduce((acc, curr) => acc + curr['Office Redirect'], 0),
    'Overcharged Auto': SCAM_TREND_DATA.reduce((acc, curr) => acc + curr['Overcharged Auto'], 0),
    'Commission Tout': SCAM_TREND_DATA.reduce((acc, curr) => acc + curr['Commission Tout'], 0),
  };

  const highestScam = Object.entries(categoryTotals).reduce((a, b) => a[1] > b[1] ? a : b);

  return (
    <section className="bg-white rounded-2xl border border-outline-variant p-5 shadow-soft space-y-4">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-outline-variant/40 pb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-error animate-ping"></span>
            <span className="text-[10px] font-bold text-error uppercase tracking-widest">Live CP Intel</span>
          </div>
          <h3 className="font-bold text-base text-primary tracking-tight mt-0.5">Connaught Place Scam Trends</h3>
          <p className="text-[11px] text-on-surface-variant">Reported tourist trickery and hustle incidents over the last 7 days</p>
        </div>
        
        {/* Total stats pill */}
        <div className="flex gap-2 self-start sm:self-center">
          <div className="px-3 py-1.5 bg-error-container/40 rounded-xl border border-error/15 text-center">
            <span className="block text-xs font-black text-error">{totalIncidents}</span>
            <span className="text-[8px] font-bold text-error uppercase tracking-wider">Weekly Reports</span>
          </div>
          <div className="px-3 py-1.5 bg-primary-container/40 rounded-xl border border-primary/10 text-center">
            <span className="block text-xs font-black text-primary">{highestScam[1]}</span>
            <span className="text-[8px] font-bold text-primary uppercase tracking-wider">Peak ({highestScam[0].split(' ')[0]})</span>
          </div>
        </div>
      </div>

      {/* Chart container */}
      <div className="w-full h-64 md:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={SCAM_TREND_DATA}
            margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E5E0" />
            <XAxis 
              dataKey="day" 
              tick={{ fill: '#78716C', fontSize: 10, fontWeight: 'bold' }} 
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              tick={{ fill: '#78716C', fontSize: 10, fontWeight: 'bold' }} 
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #c2c9bd',
                borderRadius: '12px',
                padding: '10px',
                fontSize: '11px',
                fontFamily: 'Inter, sans-serif',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
              }}
              cursor={{ fill: 'rgba(30, 70, 32, 0.03)' }}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              iconType="circle"
              iconSize={8}
              wrapperStyle={{
                fontSize: '10px',
                fontWeight: 'bold',
                paddingTop: '12px'
              }}
            />
            <Bar 
              dataKey="Shoe Polish" 
              stackId="a" 
              fill={SCAM_COLORS['Shoe Polish']} 
              radius={[0, 0, 0, 0]} 
              opacity={activeCategory && activeCategory !== 'Shoe Polish' ? 0.3 : 1}
            />
            <Bar 
              dataKey="Office Redirect" 
              stackId="a" 
              fill={SCAM_COLORS['Office Redirect']} 
              radius={[0, 0, 0, 0]} 
              opacity={activeCategory && activeCategory !== 'Office Redirect' ? 0.3 : 1}
            />
            <Bar 
              dataKey="Overcharged Auto" 
              stackId="a" 
              fill={SCAM_COLORS['Overcharged Auto']} 
              radius={[0, 0, 0, 0]} 
              opacity={activeCategory && activeCategory !== 'Overcharged Auto' ? 0.3 : 1}
            />
            <Bar 
              dataKey="Commission Tout" 
              stackId="a" 
              fill={SCAM_COLORS['Commission Tout']} 
              radius={[4, 4, 0, 0]} 
              opacity={activeCategory && activeCategory !== 'Commission Tout' ? 0.3 : 1}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Interactive Legend / Breakdown List */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 pt-2">
        {Object.entries(categoryTotals).map(([catName, value]) => {
          const color = SCAM_COLORS[catName as keyof typeof SCAM_COLORS];
          const isSelected = activeCategory === catName;
          
          return (
            <button
              key={catName}
              onClick={() => setActiveCategory(isSelected ? null : catName)}
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                isSelected 
                  ? 'bg-stone-100 border-primary shadow-2xs scale-[1.02]' 
                  : 'bg-stone-50/50 border-outline-variant/60 hover:bg-stone-50'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: color }} />
                <span className="text-[10px] font-black text-on-surface truncate uppercase tracking-tight">{catName}</span>
              </div>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-sm font-black text-primary">{value}</span>
                <span className="text-[9px] text-stone-400 font-bold">
                  {Math.round((value / totalIncidents) * 100)}%
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Strategic Recommendation Callout */}
      <div className="bg-stone-50 border border-outline-variant/40 rounded-xl p-3 flex gap-3 items-start text-xs leading-relaxed text-on-surface-variant">
        <span className="material-symbols-outlined text-lg text-amber-600 shrink-0 font-fill" style={{ fontVariationSettings: "'FILL' 1" }}>gpp_maybe</span>
        <div>
          <span className="font-bold text-primary block">Tactical Command recommendation:</span>
          Overcharged Auto rickshaws and Tourist Office redirects peak during midday transit hours (12:00 PM – 4:00 PM) near Rajiv Chowk Gate 2. Utilize metro tunnels for safety and stay composed.
        </div>
      </div>
    </section>
  );
};
