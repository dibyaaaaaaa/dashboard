import React from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';

const R4 = () => {
  const barData = [
    { month: 'Sep', value: 40, highlight: false },
    { month: 'Oct', value: 70, highlight: true, badge: '$11,035' },
    { month: 'Nov', value: 55, highlight: true, badge: '$9,288' },
  ];

  const salesDynamicData = [
    { week: 'W1', val: 30 }, { week: 'W3', val: 45 }, 
    { week: 'W5', val: 35 }, { week: 'W7', val: 60 }, 
    { week: 'W9', val: 40 }, { week: 'W11', val: 50 }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
      {/* Platform Value Card */}
      <div className="bg-white/40 backdrop-blur-md rounded-3xl border border-white/20 p-4 shadow-sm flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-tight">Platform value</h3>
            <div className="flex items-center gap-1 px-2 py-0.5 bg-white border border-slate-100 rounded-lg cursor-pointer">
              <div className="w-3 h-3 bg-rose-500 rounded-sm" />
              <span className="text-[10px] font-bold text-slate-600">Dribbble</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </div>
          </div>
          <div className="flex bg-slate-100/50 p-1 rounded-full">
            <button className="px-3 py-1 bg-black text-white text-[10px] font-bold rounded-full shadow-sm">Revenue</button>
            <button className="px-3 py-1 text-slate-400 text-[10px] font-bold">Leads</button>
            <button className="px-3 py-1 text-slate-400 text-[10px] font-bold">W/L</button>
          </div>
        </div>

        <div className="flex gap-4 flex-1">
          {/* Summary Panel */}
          <div className="w-1/3 bg-[#d12c56] rounded-2xl p-4 text-white flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-medium opacity-80 uppercase tracking-wider">Revenue</p>
              <h4 className="text-xl font-black">$18,552</h4>
            </div>
            <div>
              <p className="text-[10px] font-medium opacity-80 uppercase mb-1">Leads</p>
              <p className="text-xs font-black">373 <span className="opacity-60 font-medium text-[10px]">97/276</span></p>
            </div>
            <div>
              <p className="text-[10px] font-medium opacity-80 uppercase mb-1">Win/loss</p>
              <p className="text-xs font-black">16% <span className="opacity-60 font-medium text-[10px]">51/318</span></p>
            </div>
          </div>

          {/* Monthly Bar Chart */}
          <div className="flex-1 flex items-end justify-between px-2 pt-8 pb-2">
            {barData.map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-2 w-full group relative">
                {item.highlight && (
                  <div className="absolute -top-7 px-2 py-0.5 bg-[#d12c56] text-white text-[9px] font-bold rounded-md shadow-sm after:content-[''] after:absolute after:top-full after:left-1/2 after:-ml-1 after:border-4 after:border-transparent after:border-t-[#d12c56]">
                    {item.badge}
                  </div>
                )}
                <div className="w-8 bg-slate-100 rounded-t-lg relative overflow-hidden h-24">
                  <div 
                    className={`absolute bottom-0 w-full rounded-t-lg transition-all duration-500 ${item.highlight ? 'bg-[#d12c56] h-3/4' : 'bg-slate-300 h-1/2'}`}
                  />
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-5 h-5 rounded-full bg-slate-200 border border-white shadow-sm mb-1" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase">{item.month}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sales Dynamic Card */}
      <div className="bg-white/40 backdrop-blur-md rounded-3xl border border-white/20 p-4 shadow-sm flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xs font-black text-slate-800 uppercase tracking-tight">Sales dynamic</h3>
          <ArrowUpRight className="w-4 h-4 text-slate-400 cursor-pointer" />
        </div>

        {/* Trend Line Area */}
        <div className="flex-1 relative mb-6 min-h-[120px]">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100">
            <path d="M0 80 Q 50 70, 100 85 T 200 60 T 300 75 T 400 50" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="4" />
            <path d="M0 90 Q 50 85, 100 60 T 200 75 T 300 40 T 400 55" fill="none" stroke="#d12c56" strokeWidth="2.5" />
            <circle cx="100" cy="60" r="4" fill="#d12c56" stroke="white" strokeWidth="1" />
            <circle cx="300" cy="40" r="4" fill="#d12c56" stroke="white" strokeWidth="1" />
          </svg>
          <div className="flex justify-between mt-2 px-1">
            {salesDynamicData.map(d => (
              <span key={d.week} className="text-[10px] font-bold text-slate-400">{d.week}</span>
            ))}
          </div>
        </div>

        {/* Sales Detail Row */}
        <div className="bg-white/60 rounded-2xl p-2 border border-white/40 flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-2 pl-1">
            <div className="w-6 h-6 rounded-full bg-slate-300 overflow-hidden shrink-0" />
            <span className="font-bold text-slate-700">Eren Y.</span>
          </div>
          <span className="font-black text-slate-800">$117,115</span>
          <span className="px-2 py-0.5 bg-black text-white rounded-full text-[9px] font-bold">22</span>
          <span className="font-bold text-slate-800">84</span>
          <div className="flex items-center gap-1 pr-2">
            <span className="font-bold text-slate-500">32%</span>
            <div className="flex items-center gap-1 text-[9px]">
              <span className="bg-slate-900 text-white px-1.5 rounded-full">7</span>
              <span className="text-slate-400">15</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default R4;