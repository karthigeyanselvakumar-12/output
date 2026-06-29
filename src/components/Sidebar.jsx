import React from 'react';
import { Icons } from './Icons';

export const Sidebar = () => {
  return (
    <div className="w-16 bg-[#0056b3] h-screen flex flex-col items-center py-4 text-white shrink-0 z-20 shadow-lg">
      <div className="mb-8 p-2 rounded hover:bg-white/10 cursor-pointer">
        <Icons.ChevronRight size={20} />
      </div>

      <div className="flex flex-col space-y-6 w-full items-center">
        <NavItem icon={<Icons.Home size={20} />} label="Home" />
        <NavItem icon={<Icons.Monitor size={20} />} label="Dashboard" />
        <NavItem icon={<Icons.FileText size={20} />} label="Reports" />
        <NavItem icon={<Icons.Shield size={20} />} label="Access" active />
        <NavItem icon={<Icons.Settings size={20} />} label="Settings" />
      </div>

      <div className="mt-auto mb-4">
        <div className="p-3 hover:bg-white/10 rounded-lg cursor-pointer transition-colors">
          <Icons.LogOut size={20} />
        </div>
      </div>
    </div>
  );
};

const NavItem = ({ icon, active }) => (
  <div
    className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
      active ? 'bg-white/20 shadow-inner' : 'hover:bg-white/10'
    }`}
  >
    {icon}
  </div>
);
