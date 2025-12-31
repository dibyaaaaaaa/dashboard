import React from 'react';
import { Search, SlidersHorizontal, Download, Share2, Plus } from 'lucide-react';

const Navbar = () => {
  // Define sidebar width for easy maintenance
  const sidebarWidth = "w-64"; 

  return (
    <nav 
    className={`fixed top-0 right-0 h-20 ${sidebarWidth ? 'left-[236px]' : 'left-0'} z-10 transition-all duration-300`}
    >
      {/* The Inner Container 
        - Rounded corners 
        - Off-white/beige background
        - Subtle shadow
      */}
      <div className="w-full h-14  flex items-center justify-between px-4">
        
        {/* LEFT SECTION: Search Bar */}
        <div className="flex-1 max-w-md ml-4">
          <div className="relative group">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search size={18} className="text-gray-400 group-focus-within:text-pink-500 transition-colors" />
            </span>
            <input
              type="text"
              className="block w-full pl-10 pr-4 py-2 bg-white border border-gray-100 text-sm rounded-full 
              focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-pink-300 
              placeholder:text-gray-400 transition-all shadow-sm"
              placeholder="Try searching 'insights'"
            />
          </div>
        </div>

        {/* RIGHT SECTION: Utilities & Profile */}
        <div className="flex items-center gap-3">
          
          {/* Utility Icon Buttons */}


          {/* User Avatar */}
          <div className="flex items-center">
            <div className="w-9 h-9 rounded-full border-2 border-white shadow-sm overflow-hidden bg-gray-200 cursor-pointer hover:opacity-80 transition-opacity">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                alt="User" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Primary Action Button */}
          <button className="ml-2 w-9 h-9 flex items-center justify-center bg-[#FF4D94] hover:bg-[#ff3686] text-white rounded-full shadow-lg shadow-pink-200 transition-all active:scale-95">
            <Plus size={22} strokeWidth={2.5} />
          </button>
          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;