import React, { useState, useRef, useEffect } from 'react';
import { Icons } from './Icons';

export const MultiSelect = ({ 
  label, 
  options, 
  value, 
  onChange,
  placeholder = "Select...",
  required
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const handleRemove = (id, e) => {
    e.stopPropagation();
    onChange(value.filter(v => v.id !== id));
  };

  const handleSelect = (option) => {
    if (!value.find(v => v.id === option.id)) {
      onChange([...value, option]);
    }
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const availableOptions = options.filter(opt => !value.find(v => v.id === opt.id));

  return (
    <div className="flex flex-col space-y-1 relative" ref={containerRef}>
      <label className="text-xs font-semibold text-gray-500">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`min-h-[38px] w-full border rounded-md px-2 py-1 flex flex-wrap items-center gap-2 cursor-pointer bg-white transition-all
          ${isOpen ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-300 hover:border-gray-400'}`}
      >
        {value.length === 0 && (
          <span className="text-sm text-gray-400 px-1">{placeholder}</span>
        )}
        
        {value.map((item) => (
          <div key={item.id} className="flex items-center bg-gray-100 border border-gray-200 rounded px-2 py-0.5">
            <span className="text-xs font-medium text-gray-700 mr-1">{item.label}</span>
            <button 
              onClick={(e) => handleRemove(item.id, e)}
              className="text-gray-400 hover:text-red-500"
            >
              <Icons.X size={12} />
            </button>
          </div>
        ))}
        
        <div className="ml-auto">
          <Icons.ChevronDown size={16} className="text-gray-400" />
        </div>
      </div>

      {isOpen && availableOptions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-48 overflow-y-auto">
          {availableOptions.map((opt) => (
            <div 
              key={opt.id}
              onClick={() => handleSelect(opt)}
              className="px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 cursor-pointer"
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};