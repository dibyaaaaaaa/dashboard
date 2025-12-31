import React from 'react';
import { Plus, Settings, Download, Share2, TrendingUp,ArrowDown } from 'lucide-react';

const R1 = () => {
  const metrics = [
    { value: '$209,633', percent: '+12.5%', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1' },
    { value: '4,312', percent: '+3.2%', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2' },
    { value: '89.4%', percent: '+1.1%', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3' },
    { value: '$12,040', percent: '-0.4%', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=4' },
    { value: '2,105', percent: '+8.1%', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=5' },
  ];
  return (
    /* REMOVED: bg-white, rounded-[2.5rem], shadow-sm, border, and p-10 
       KEPT: Layout structure and margins/padding for content alignment
       ml-[236px] mt-20 p-8 min-h-[calc(100vh-80px)]
    */
    <div className="p-8"> //
      
      {/* 🟦 ROW 1A: PEOPLE & QUICK ACTIONS */}
      <div className="flex items-center justify-between mb-8">
        {/* Left: Collaborators */}
        <div className="flex items-center -space-x-2">
          <button className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors z-10">
            <Plus size={16} />
          </button>
          <div className="w-8 h-8 rounded-full border-2 border-white bg-orange-100 overflow-hidden">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=1" alt="user" />
          </div>
          <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-100 overflow-hidden">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=2" alt="user" />
          </div>
        </div>

        {/* Right: Quick Actions */}
        <div className="flex items-center gap-3">
          <button className="p-2 text-gray-400 hover:bg-white/50 rounded-xl transition-all">
            <Settings size={20} />
          </button>
          <button className="p-2 text-gray-400 hover:bg-white/50 rounded-xl transition-all">
            <Download size={20} />
          </button>
          <button className="p-2 text-gray-400 hover:bg-white/50 rounded-xl transition-all">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      {/* 🟦 ROW 1B: SECTION TITLE */}
      <div className="mb-2">
        <span className="text-gray-400 font-bold text-2xl tracking-widest uppercase">
          New report
        </span>
      </div>

      {/* 🟦 ROW 1C: PRIMARY METRIC & SUMMARY */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        
        {/* Left Side: Revenue Focus */}
        <div className="space-y-1">
          <h3 className="text-gray-500 text-lg font-medium">Revenue</h3>
          <div className="flex items-baseline gap-4">
            <h1 className="text-5xl font-bold text-gray-900 tracking-tight">$528,976.82</h1>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 bg-pink-500 text-white px-2.5 py-1 rounded-full text-xs font-bold">
                <TrendingUp size={14} />
                +7.9%
              </span>
              <span className="text-gray-400 text-xs font-medium">
              $27335.09 
              </span>
              {/* <span className="text-gray-300 ml-1">vs last month</span> */}
            </div>
          </div>
        </div>

        {/* Right Side: Summary Cards */}
        <div className="flex items-center gap-4">
          <div className="min-w-[130px] p-4 rounded-2xl border border-gray-200/50 bg-white/40">
            <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Top sales</p>
            <p className="text-xl font-bold text-gray-800">72</p>
          </div>
          <div className="min-w-[130px] p-4 rounded-2xl border border-gray-200/50 bg-black/80">
            <p className="text-[10px] text-white font-bold uppercase mb-1">Best deal</p>
            <p className="text-xl font-bold text-white">$42,300k</p>
          </div>
          <div className="min-w-[80px] p-4 rounded-2xl border border-gray-200/50 bg-white/40">
            <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Deals</p>
            <p className="inline-flex items-center justify-center 
              text-xs text-white bg-zinc-200 rounded-full px-2 py-1">256</p>
          </div>
          <div className="min-w-[80px] p-4 rounded-2xl border border-pink-200 bg-white/40">
            <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Value</p>
            <p className="inline-flex items-center justify-center 
              text-xs text-white bg-pink-500 rounded-full px-2 py-1">528</p>
             {/* <span className="flex items-center gap-1 text-sm text-black"><ArrowDown size={14} />7.9%</span> */}

          </div>
          <div className="min-w-[80px] p-4 rounded-2xl border border-gray-200/50 bg-white/40">
            <p className="text-[10px] text-black font-bold uppercase mb-1">Win rate</p>
            <p className="inline-flex items-center justify-center 
              text-xs text-white bg-zinc-200 rounded-full px-2 py-1">44%</p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between w-full h-12 px-2 bg-white/40 border border-gray-100 rounded-full backdrop-blur-md">
      <div className="flex items-center gap-2 overflow-hidden">
        {metrics.map((item, idx) => (
          <div 
            key={idx} 
            className="flex items-center h-9 px-3 gap-3 bg-white border border-gray-100 rounded-full shadow-sm shrink-0"
          >
            <img 
              src={item.img} 
              alt="metric-icon" 
              className="w-6 h-6 rounded-full bg-gray-50 border border-gray-100" 
            />
            <span className="text-[13px] font-bold text-slate-900 tracking-tight">
              {item.value}
            </span>
            <span className="text-[11px] font-medium text-slate-400">
              {item.percent}
            </span>
          </div>
        ))}
      </div>

      <button className="flex items-center justify-center h-9 px-6 ml-4 bg-black hover:bg-zinc-800 text-white text-[13px] font-semibold rounded-full transition-all shrink-0">
        Details
      </button>
    </div>


    </div>
  );
};

export default R1;