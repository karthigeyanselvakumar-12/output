import React from 'react';

export const Illustration = () => {
  return (
    <div className="flex flex-col items-center justify-center opacity-80 mt-10">
      <svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    
        <rect x="60" y="140" width="80" height="10" rx="2" fill="#4B5563" />
        <rect x="90" y="120" width="20" height="20" fill="#6B7280" />
        
       
        <rect x="20" y="20" width="160" height="100" rx="4" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="2" />
        
        
        <rect x="30" y="30" width="140" height="80" fill="white" />
        
        
        <rect x="35" y="40" width="20" height="20" rx="10" fill="#E0E7FF" />
        <rect x="65" y="45" width="90" height="10" rx="2" fill="#F3F4F6" />
        
        <rect x="35" y="70" width="20" height="20" rx="10" fill="#E0E7FF" />
        <rect x="65" y="75" width="90" height="10" rx="2" fill="#F3F4F6" />
        
       
        <circle cx="100" cy="80" r="30" fill="white" stroke="#2563EB" strokeWidth="8" />
        <circle cx="100" cy="80" r="24" fill="#EFF6FF" />
        
      
        <path d="M122 102L145 125" stroke="#2563EB" strokeWidth="8" strokeLinecap="round" />
        
     
        <circle cx="100" cy="72" r="8" fill="#3B82F6" />
        <path d="M88 92C88 86 92 82 100 82C108 82 112 86 112 92" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <p className="mt-4 text-gray-400 text-sm font-medium">Please enter criteria to search</p>
    </div>
  );
};