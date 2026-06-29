import React from 'react';
import { Icons } from './Icons';

export const Header = () => {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm z-10">
      <div className="flex items-center space-x-8">
        <div className="font-bold text-xl text-gray-700 tracking-tight">Logo</div>
        
        <div className="hidden md:flex items-center border border-gray-300 rounded-md overflow-hidden h-8 bg-gray-50 focus-within:ring-1 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
          <div className="flex items-center px-3 border-r border-gray-300 bg-gray-100 h-full cursor-pointer hover:bg-gray-200">
            <span className="text-xs text-gray-600 font-medium mr-1">Category</span>
            <Icons.ChevronDown size={12} className="text-gray-500" />
          </div>
          <input 
            type="text" 
            placeholder="Search" 
            className="px-3 py-1 outline-none text-sm w-64 bg-transparent"
          />
          <button className="px-3 h-full flex items-center justify-center text-gray-500 hover:text-blue-600">
            <Icons.Search size={16} />
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-5 text-gray-600">
        <button className="hover:text-blue-600 transition-colors relative">
          <Icons.Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
        <button className="hover:text-blue-600 transition-colors">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center border border-blue-200 text-blue-700 font-semibold text-sm">
            JD
          </div>
        </button>
      </div>
    </header>
  );
};