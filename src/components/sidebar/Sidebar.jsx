import React, { useState } from 'react';
import { Star, Clock, ShoppingCart, Target, LayoutDashboard, FileText, Users, PieChart, BarChart3, Mail, ChevronDown, ChevronRight, Plus, Folder, MessageCircle, Settings } from 'lucide-react';

const Sidebar = () => {
  const [expandedSections, setExpandedSections] = useState({
    sharedWithMe: false,
    shareWithMe: true,
    myReports: true
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <div className="fixed top-0 left-0 flex h-screen bg-gray-50 z-20 border-r border-gray-200">
      {/* LEFT ICON STRIP */}
      <div className="w-13 bg-gray-100 flex flex-col items-center py-6">
        {/* Logo at Top */}
        <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center mb-8">
          <span className="text-white font-bold text-lg">C</span>
        </div>

        {/* Main Icon Buttons */}
        <div className="flex flex-col items-center space-y-3">
          <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
            <Users className="w-5 h-5" />
          </button>
          
          <button className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center text-white shadow-md">
            <LayoutDashboard className="w-5 h-5" />
          </button>
          
          <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
            <FileText className="w-5 h-5" />
          </button>
          
          <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
            <BarChart3 className="w-5 h-5" />
          </button>
          
          <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
            <PieChart className="w-5 h-5" />
          </button>
        </div>

        {/* Spacer */}
        <div className="flex-1"></div>

        {/* Bottom Icon Buttons */}
        <div className="flex flex-col items-center space-y-3 pb-2">
          <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
            <MessageCircle className="w-5 h-5" />
          </button>
          
          <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* RIGHT CONTENT PANEL */}
      <div className="w-51 bg-gray-100  border-r border-gray-200 flex flex-col">
        {/* Brand Header */}
        <div className="px-4 py-4 flex items-center space-x-2 border-b border-gray-100  ">
          <div className="flex items-center flex-1">
            <span className="font-semibold text-gray-900 text-sm">Codename.com</span>
            <ChevronDown className="w-4 h-4 ml-1 text-gray-500" />
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 overflow-y-auto py-3 bg-gray-100 ">
          {/* Quick Links */}
          <div className="px-2 space-y-0.5 mb-3">
            <button className="w-full flex items-center space-x-2 px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-xs">
              <Star className="w-3.5 h-3.5" />
              <span>Starred</span>
            </button>
            
            <button className="w-full flex items-center space-x-2 px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-xs">
              <Clock className="w-3.5 h-3.5" />
              <span>Recent</span>
            </button>
            
            <button className="w-full flex items-center space-x-2 px-3 py-2 text-gray-900 font-medium hover:bg-gray-50 rounded-lg transition-colors text-sm">
              <span>Sales list</span>
            </button>
            
            <button className="w-full flex items-center space-x-2 px-3 py-2 text-gray-900 font-medium hover:bg-gray-50 rounded-lg transition-colors text-sm">
              <span>Goals</span>
            </button>
            
            <button className="w-full flex items-center justify-between px-3 py-2 bg-gray-100  text-gray-900 font-medium rounded-lg text-sm">
              <span>Dashboard</span>
              <Plus className="w-4 h-4 text-gray-500" />
            </button>
          </div>

          {/* Codename Section */}
          <div className="px-2 mb-3">
            <div className="mb-1">
              <button className="w-full flex items-center space-x-2 px-3 py-2 text-gray-900 font-medium hover:bg-gray-50 rounded-lg transition-colors text-sm">
                <span>Codename</span>
              </button>
            </div>

            {/* Shared with me - Expandable */}
            <div className="ml-2">
              <button 
                onClick={() => toggleSection('sharedWithMe')}
                className="w-full flex items-center justify-between px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors text-sm"
              >
                <span>Shared with me</span>
                {expandedSections.sharedWithMe ? 
                  <ChevronDown className="w-4 h-4 text-gray-400" /> : 
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                }
              </button>
              
              {expandedSections.sharedWithMe && (
                <div className="ml-3 mt-1 space-y-0.5">
                  <button className="w-full flex items-center px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-sm">
                    <span>Cargo2go</span>
                  </button>
                  
                  <button className="w-full flex items-center justify-between px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-sm">
                    <span>Cloudz3r</span>
                    <span className="w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">2</span>
                  </button>
                  
                  <button className="w-full flex items-center px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-sm">
                    <span>Idioma</span>
                  </button>
                  
                  <button className="w-full flex items-center px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-sm">
                    <span>Syllables</span>
                  </button>
                  
                  <button className="w-full flex items-center px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-sm">
                    <span>x-0b</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Reports Section */}
          <div className="px-2 mb-3">
            <div className="flex items-center justify-between px-3 py-2 mb-1">
              <span className="text-gray-900 font-medium text-sm">Reports</span>
              <Plus className="w-4 h-4 text-gray-500" />
            </div>

            <div className="ml-2">
              <button 
                onClick={() => toggleSection('shareWithMe')}
                className="w-full flex items-center justify-between px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors text-sm"
              >
                <span>Share with me</span>
                {expandedSections.shareWithMe ? 
                  <ChevronDown className="w-4 h-4 text-gray-400" /> : 
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                }
              </button>
              
              {expandedSections.shareWithMe && (
                <div className="ml-3 mt-1 space-y-0.5">
                  <button className="w-full flex items-center px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-sm">
                    <span>Deals by user</span>
                  </button>
                  
                  <button className="w-full flex items-center px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-sm">
                    <span>Deal duration</span>
                  </button>
                </div>
              )}
            </div>

            {/* My reports */}
            <div className="ml-2 mt-1">
              <button 
                onClick={() => toggleSection('myReports')}
                className="w-full flex items-center justify-between px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors text-sm"
              >
                <span>My reports</span>
                {expandedSections.myReports ? 
                  <ChevronDown className="w-4 h-4 text-gray-400" /> : 
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                }
              </button>
              
              {expandedSections.myReports && (
                <div className="ml-3 mt-1 space-y-0.5">
                  <button className="w-full flex items-center px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-sm">
                    <span>Emails received</span>
                  </button>
                  
                  <button className="w-full flex items-center px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-sm">
                    <span>Deal duration</span>
                  </button>
                  
                  <button className="w-full flex items-center px-3 py-1.5 text-pink-600 hover:bg-pink-50 rounded-lg transition-colors text-sm font-medium">
                    <span>New report</span>
                  </button>
                </div>
              )}
            </div>

            {/* Analytics */}
            <div className="ml-2 mt-1">
              <button className="w-full flex items-center justify-between px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors text-sm">
                <span>Analytics</span>
                <span className="w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">7</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Utility */}
        <div className="px-4 py-3 border-t border-gray-100">
          <button className="flex items-center space-x-2 text-gray-500 hover:text-gray-700 transition-colors text-sm">
            <Folder className="w-4 h-4" />
            <span>Manage folders</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;