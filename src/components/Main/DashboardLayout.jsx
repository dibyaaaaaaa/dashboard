
import Sidebar from '../sidebar/Sidebar';
import React from 'react';
import Navbar from '../topbar/Navbar';


    const DashboardLayout = ({ children }) => {
        return (
          <div className="min-h-screen bg-[#f4f2f1]">
            <Sidebar/>
      
            <div className="ml-[236px]">
              <Navbar/>
              <main className="pt-20">
                {children}
              </main>
            </div>
          </div>
        );
      };

export default DashboardLayout

  