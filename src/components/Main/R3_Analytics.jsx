// import React from 'react';

// const R3_Analytics = () => {
//   const platforms = [
//     { name: 'Dribbble', value: '$227,459', percent: '43%', color: 'bg-rose-100 text-rose-500' },
//     { name: 'Instagram', value: '$142,823', percent: '27%', color: 'bg-orange-100 text-orange-500' },
//     { name: 'Behance', value: '$89,935', percent: '11%', color: 'bg-blue-100 text-blue-500' },
//     { name: 'Google', value: '$37,028', percent: '7%', color: 'bg-gray-100 text-gray-500' },
//   ];

//   const salesData = [
//     { name: 'Armin A.', rev: '$209,633', leads: 41, kpi: 118, kpiVal: '0.84', wl: '31% 12 29', active: false },
//     { name: 'Mikasa A.', rev: '$156,841', leads: 54, kpi: 103, kpiVal: '0.89', wl: '39% 21 33', active: true },
//     { name: 'Eren Y.', rev: '$117,115', leads: 22, kpi: 84, kpiVal: '0.79', wl: '32% 7 15', active: false },
//   ];

//   const workPlatforms = [
//     { name: 'Dribbble', value: '45.3%', amount: '$71,048', icon: 'D', color: 'text-rose-500 bg-rose-50', span: 'col-span-2' },
//     { name: 'Instagram', value: '28.1%', amount: '$44,072', icon: 'I', color: 'text-orange-500 bg-orange-50', span: 'col-span-1' },
//     { name: 'Google', value: '14.1%', amount: '$22,114', icon: 'G', color: 'text-blue-500 bg-blue-50', span: 'col-span-1' },
//   ];

//   return (
//     <div className="grid grid-cols-1 xl:grid-cols-3 gap-3 mt-3">
//       {/* Column 1: Platforms List - Small Box Type */}
//       <div className="bg-white/40 backdrop-blur-md rounded-2xl border border-white/20 p-3 flex flex-col shadow-sm">
//         <div className="flex justify-between items-center mb-2">
//           <h3 className="text-[13px] font-bold text-slate-800">Platforms</h3>
//           <button className="text-slate-400 hover:text-slate-600 transition-colors">
//             <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
//             </svg>
//           </button>
//         </div>
//         <div className="space-y-1.5">
//           {platforms.map((p, i) => (
//             <div key={i} className="flex items-center justify-between p-1.5 px-2 rounded-xl bg-white border border-slate-100 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-slate-200 transition-all cursor-pointer">
//               <div className="flex items-center gap-2">
//                 <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[9px] ${p.color}`}>
//                   {p.name[0]}
//                 </div>
//                 <span className="text-[11px] font-bold text-slate-600 tracking-tight">{p.name}</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <span className="text-[11px] font-black text-slate-800 tracking-tight">{p.value}</span>
//                 <span className="text-[9px] font-bold text-slate-400 w-6 text-right">{p.percent}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Column 2: Deals Bar Chart - Gray Background */}
//       <div className="bg-slate-50/80 backdrop-blur-md rounded-2xl border border-slate-200/60 p-3 flex flex-col shadow-sm">
//         <div className="flex justify-between items-center mb-2">
//           <h3 className="font-bold text-slate-800 text-[12px] tracking-tight">
//             Deals amount <span className="text-[9px] font-normal text-slate-400 block -mt-0.5">by referrer category</span>
//           </h3>
//           <button className="flex items-center gap-1 px-1.5 py-0.5 bg-white border border-slate-200 rounded-md text-[9px] font-bold text-slate-500 shadow-sm">
//             Filters
//             <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
//           </button>
//         </div>
        
//         <div className="flex-1 flex items-end justify-around gap-1.5 pb-0.5 mt-2">
//           {[
//             { h: 'h-20', c: 'bg-blue-500', bg: 'bg-blue-100', t: 'Bē', tc: 'text-blue-500' },
//             { h: 'h-28', c: 'bg-green-500', bg: 'bg-green-100', t: 'G', tc: 'text-green-500' },
//             { h: 'h-16', c: 'bg-orange-500', bg: 'bg-orange-100', t: 'I', tc: 'text-orange-500' },
//             { h: 'h-24', c: 'bg-rose-500', bg: 'bg-rose-100', t: 'D', tc: 'text-rose-500' }
//           ].map((bar, i) => (
//             <div key={i} className="flex flex-col items-center gap-1.5 w-full">
//               <div className={`w-6 ${bar.bg} rounded-t-md relative group ${bar.h}`}>
//                 <div className={`absolute bottom-0 w-full ${bar.c} rounded-t-md transition-all h-2/3 shadow-sm`}></div>
//               </div>
//               <div className={`w-5 h-5 rounded-md bg-white border border-slate-100 flex items-center justify-center text-[8px] ${bar.tc} font-black shadow-xs`}>{bar.t}</div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Column 3: Table & Work Platform Boxes */}
//       <div className="bg-white/40 backdrop-blur-md rounded-2xl border border-white/20 p-3 flex flex-col shadow-sm">
//         <div className="overflow-x-auto mb-2">
//           <table className="w-full text-left">
//             <thead>
//               <tr className="text-[8px] font-black text-slate-400 uppercase tracking-widest">
//                 <th className="pb-1 px-0.5">Sales</th>
//                 <th className="pb-1 px-0.5">Revenue</th>
//                 <th className="pb-1 px-0.5 text-center">Leads</th>
//                 <th className="pb-1 px-0.5">KPI</th>
//                 <th className="pb-1 px-0.5 text-right">W/L</th>
//               </tr>
//             </thead>
//             <tbody className="text-[10px]">
//               {salesData.map((row, i) => (
//                 <tr key={i} className={`${row.active ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)] rounded-lg' : ''}`}>
//                   <td className="py-1 px-0.5">
//                     <div className="flex items-center gap-1">
//                       <div className="w-4 h-4 rounded-full bg-slate-200 shrink-0" />
//                       <span className="font-bold text-slate-700 whitespace-nowrap">{row.name}</span>
//                     </div>
//                   </td>
//                   <td className="py-1 px-0.5 font-black text-slate-800">{row.rev}</td>
//                   <td className="py-1 px-0.5 text-center">
//                     <span className="px-1 py-0 bg-slate-900 text-white rounded-full text-[7px] font-bold">{row.leads}</span>
//                   </td>
//                   <td className="py-1 px-0.5 font-black text-[9px] text-slate-800">{row.kpiVal}</td>
//                   <td className="py-1 px-0.5 text-right">
//                     <div className="flex items-center justify-end gap-1 font-bold text-slate-500">
//                       {row.wl.split(' ')[0]}
//                       {row.active && <div className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />}
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         <div className="mt-1 pt-2 border-t border-white/60">
//           <h4 className="text-[9px] font-black text-slate-800 uppercase tracking-tight mb-2">Work with platforms</h4>
//           <div className="grid grid-cols-2 gap-2">
//             {workPlatforms.map((platform) => (
//               <div key={platform.name} className={`${platform.span} p-2 rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between`}>
//                 <div className="flex items-center justify-between mb-1">
//                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-black text-[9px] ${platform.color}`}>
//                     {platform.icon}
//                   </div>
//                   <div className="flex items-center gap-1 text-[8px] font-bold text-slate-400">
//                     {platform.amount}
//                   </div>
//                 </div>
//                 <div className="flex items-end justify-between">
//                   <div className="flex flex-col">
//                     <span className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">{platform.name}</span>
//                     <span className="text-[13px] font-black text-slate-900 leading-none">{platform.value}</span>
//                   </div>
//                   <div className="w-10 h-1 bg-slate-50 rounded-full overflow-hidden mb-1">
//                     <div className={`h-full ${platform.color.split(' ')[0].replace('text', 'bg')} transition-all`} style={{ width: platform.value }} />
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default R3_Analytics;
import React from "react";
import { ChevronDown, MoreVertical } from "lucide-react";

const R3_Analytics = () => {
  const platforms = [
    { name: "Dribbble", value: "$227,459", percent: "43%", color: "bg-rose-100 text-rose-500", label: "D" },
    { name: "Instagram", value: "$142,823", percent: "27%", color: "bg-orange-100 text-orange-500", label: "I" },
    { name: "Behance", value: "$89,935", percent: "11%", color: "bg-blue-100 text-blue-500", label: "B" },
    { name: "Google", value: "$37,028", percent: "7%", color: "bg-gray-100 text-gray-500", label: "G" },
  ];

  const salesData = [
    { name: "Armin A.", rev: "$209,633", leads: 41, kpi: "0.84", wl: "31%", active: false },
    { name: "Mikasa A.", rev: "$156,841", leads: 54, kpi: "0.89", wl: "39%", active: true },
    { name: "Eren Y.", rev: "$117,115", leads: 22, kpi: "0.79", wl: "32%", active: false },
  ];

  const workPlatforms = [
    { name: "Dribbble", value: "45.3%", amount: "$71,048", icon: "D", color: "text-rose-500 bg-rose-50", bar: "bg-rose-500", span: "col-span-2" },
    { name: "Instagram", value: "28.1%", amount: "$44,072", icon: "I", color: "text-orange-500 bg-orange-50", bar: "bg-orange-500", span: "col-span-1" },
    { name: "Google", value: "14.1%", amount: "$22,114", icon: "G", color: "text-blue-500 bg-blue-50", bar: "bg-blue-500", span: "col-span-1" },
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-3 mt-3">
      {/* LEFT: Platforms */}
      <div className="bg-white/40 backdrop-blur-md rounded-2xl border border-white/20 p-3 flex flex-col shadow-sm">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-[13px] font-bold text-slate-800 tracking-tight">Platforms</h3>
          <MoreVertical className="w-3.5 h-3.5 text-slate-400 cursor-pointer" />
        </div>

        <div className="space-y-1.5">
          {platforms.map((p) => (
            <div
              key={p.name}
              className="flex items-center justify-between p-1.5 px-2 rounded-xl bg-white border border-slate-100 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-slate-200 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[9px] ${p.color}`}>
                  {p.label}
                </div>
                <span className="text-[11px] font-bold text-slate-600 tracking-tight">{p.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black text-slate-800 tracking-tight">{p.value}</span>
                <span className="text-[9px] font-bold text-slate-400 w-6 text-right">{p.percent}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MIDDLE: Deals amount (Gray Background) */}
      <div className="bg-slate-50/80 backdrop-blur-md rounded-2xl border border-slate-200/60 p-3 flex flex-col shadow-sm">
        <div className="flex justify-between items-center mb-2">
          <div className="leading-tight">
            <h3 className="font-bold text-slate-800 text-[12px] tracking-tight">Deals amount</h3>
            <span className="text-[9px] font-normal text-slate-400 lowercase block">by referrer category</span>
          </div>
          <button className="flex items-center gap-1 px-1.5 py-0.5 bg-white border border-slate-200 rounded-md text-[9px] font-bold text-slate-500 shadow-sm">
            Filters <ChevronDown className="w-2.5 h-2.5" />
          </button>
        </div>

        <div className="flex-1 flex items-end justify-around gap-1.5 pb-0.5 mt-2 h-32">
          {[
            { h: "h-20", c: "bg-blue-500", bg: "bg-blue-100", label: "Bē", tc: "text-blue-500" },
            { h: "h-28", c: "bg-green-500", bg: "bg-green-100", label: "G", tc: "text-green-500" },
            { h: "h-16", c: "bg-orange-500", bg: "bg-orange-100", label: "I", tc: "text-orange-500" },
            { h: "h-24", c: "bg-rose-500", bg: "bg-rose-100", label: "D", tc: "text-rose-500" },
          ].map((bar, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 flex-1">
              <div className={`w-full max-w-[24px] ${bar.bg} rounded-t-md relative ${bar.h}`}>
                <div className={`absolute bottom-0 w-full h-2/3 ${bar.c} rounded-t-md shadow-sm`} />
              </div>
              <div className="w-5 h-5 bg-white border border-slate-100 rounded-md flex items-center justify-center text-[8px] font-black shadow-xs">
                {bar.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT: Sales + Work with platforms */}
      <div className="bg-white/40 backdrop-blur-md rounded-2xl border border-white/20 p-3 flex flex-col shadow-sm">
        <div className="overflow-x-auto mb-2">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[8px] font-black text-slate-400 uppercase tracking-widest">
                <th className="pb-1 px-0.5">Sales</th>
                <th className="pb-1 px-0.5">Revenue</th>
                <th className="pb-1 px-0.5 text-center">Leads</th>
                <th className="pb-1 px-0.5">KPI</th>
                <th className="pb-1 px-0.5 text-right">W/L</th>
              </tr>
            </thead>
            <tbody className="text-[10px]">
              {salesData.map((row) => (
                <tr key={row.name} className={`${row.active ? "bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)] rounded-lg" : ""}`}>
                  <td className="py-1 px-0.5">
                    <div className="flex items-center gap-1">
                      <div className="w-4 h-4 rounded-full bg-slate-200 shrink-0" />
                      <span className="font-bold text-slate-700 whitespace-nowrap">{row.name}</span>
                    </div>
                  </td>
                  <td className="py-1 px-0.5 font-black text-slate-800">{row.rev}</td>
                  <td className="py-1 px-0.5 text-center">
                    <span className="px-1 py-0 bg-slate-900 text-white rounded-full text-[7px] font-bold">
                      {row.leads}
                    </span>
                  </td>
                  <td className="py-1 px-0.5 font-black text-[9px] text-slate-800">{row.kpi}</td>
                  <td className="py-1 px-0.5 text-right">
                    <div className="flex items-center justify-end gap-1 font-bold text-slate-500">
                      {row.wl}
                      {row.active && <div className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-1 pt-2 border-t border-white/60">
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-[9px] font-black text-slate-800 uppercase tracking-tight">Work with platforms</h4>
            <div className="text-[9px] font-bold text-rose-500 bg-rose-50 px-1.5 py-0.5 rounded-full">
              Active 3
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {workPlatforms.map((p) => (
              <div
                key={p.name}
                className={`${p.span} p-2 rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between`}
              >
                <div className="flex justify-between items-start mb-1">
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-black text-[9px] ${p.color}`}>
                    {p.icon}
                  </div>
                  <span className="text-[8px] font-bold text-slate-400">{p.amount}</span>
                </div>
                <div className="flex items-end justify-between mt-1">
                  <div>
                    <div className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter leading-none">{p.name}</div>
                    <div className="text-[13px] font-black text-slate-900 leading-none">{p.value}</div>
                  </div>
                  <div className="w-10 h-1 bg-slate-50 rounded-full overflow-hidden mb-0.5">
                    <div className={`h-full rounded-full ${p.bar}`} style={{ width: p.value }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default R3_Analytics;