// src/components/TileSearchInput.jsx
import React, { useState } from 'react';

const TileSearchInput = ({ onSearchChange }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (onSearchChange) {
      onSearchChange(value);
    }
  };

  return (
    <div className="mb-6 sticky top-0  pb-4 z-10 border-b border-gray-200">
      <div className="relative"> {/* Added relative for icon positioning */}
        <input
          type="text"
          placeholder="Search products..." // Changed placeholder text
          className="w-full pl-10 pr-2 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" // Added pl-10 for icon
          value={searchTerm}
          onChange={handleChange}
        />
        {/* Search Icon SVG */}
        <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </div>
    </div>
  );
};

export default TileSearchInput;