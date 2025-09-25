// TileInfoBlock.js
import React from 'react';

const TileInfoBlock = ({ selectedTileFullData }) => {
  if (!selectedTileFullData) {
    return (
      <div className="flex items-center justify-between p-4 font-sans">
        <h2 className="text-2xl font-bold text-gray-800">Select a Tile</h2>
      </div>
    );
  }

  const { title, size, wearLayer, finish } = selectedTileFullData;

  return (
    <div className="flex items-center justify-between h-full p-4 font-sans">
      {/* Left Block: Title */}
      <div>
        <h2 className="text-[20px] font-bold text-[#986543]">
          {title || 'Select a Tile'}
        </h2>
      </div>

      {/* Right Block: Pill-Shaped Details */}
      <div className="flex items-center space-x-2">
        {/* Size Pill */}
        {size && (
          <div className="bg-[#f1f5f7] rounded-lg px-2 py-[2px]">
            <p className="text-[12px] font-medium text-[#986543]">{size}</p>
          </div>
        )}

        {/* Wear Layer Pill */}
        {wearLayer && (
          <div className="bg-[#f1f5f7] rounded-lg px-2 py-[2px]">
            <p className="text-[12px] font-medium text-[#986543]">{wearLayer}</p>
          </div>
        )}

        {/* Finish Pill */}
        {finish && (
          <div className="bg-[#f1f5f7] rounded-lg px-2 py-[2px]">
            <p className="text-[12px] font-medium text-[#986543]">{finish}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TileInfoBlock;