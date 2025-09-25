// RoomSelector.jsx
import React from 'react';

const RoomSelector = ({ onSelectRoomClick }) => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm">Change Room:</span>
      {/* This button will trigger the bottom sheet */}
      <button
        onClick={onSelectRoomClick}
        className="border border-gray-300 rounded px-3 py-1 text-sm bg-white hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
      >
        Select Room
      </button>
    </div>
  );
};

export default RoomSelector;