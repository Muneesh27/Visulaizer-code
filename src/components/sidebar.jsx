// src/components/Sidebar.jsx
import React, { useState, useMemo, useEffect, useRef } from "react";
import usewooTiles from "../hooks/usewooTiles";
import { IoClose, IoSearch } from "react-icons/io5"; // Import search icon

// The Sidebar component as requested by the user.
const Sidebar = ({ onTileClick, onInitialTileSelect, isOpen, onClose }) => {
  const { tiles, loading, error } = usewooTiles();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Collections"); // New state for category filter
  const initialSelectionMade = useRef(false);

  // Hardcoded categories as shown in the image
  const categories = ["All Collections", "Premium", "Stone", "Natural"];

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value.toLowerCase());
  };

  const filteredTiles = useMemo(() => {
    let tempTiles = tiles;

    // First, filter by category
    if (activeCategory !== "All Collections") {
      // NOTE: This assumes 'tile' objects have a 'tags' or 'categories' array to filter against.
      // For demonstration, I'll use a simple check on the title.
      tempTiles = tempTiles.filter((tile) =>
        tile.title.toLowerCase().includes(activeCategory.toLowerCase())
      );
    }

    // Then, filter by search term
    if (searchTerm) {
      tempTiles = tempTiles.filter(
        (tile) =>
          tile.title.toLowerCase().includes(searchTerm) ||
          tile.sku.toLowerCase().includes(searchTerm)
      );
    }
    return tempTiles;
  }, [tiles, activeCategory, searchTerm]);

  useEffect(() => {
    if (
      !loading &&
      !error &&
      filteredTiles.length > 0 &&
      !initialSelectionMade.current
    ) {
      onInitialTileSelect(filteredTiles[0], tiles);
      initialSelectionMade.current = true;
    }
  }, [loading, error, filteredTiles, onInitialTileSelect, tiles]);

  const sidebarClasses = `
    w-full lg:w-[319px] p-4 bg-[#FFFFFF] lg:relative lg:translate-x-0 lg:shadow-none z-20
    fixed inset-y-0 left-0 transform transition-transform duration-300 ease-in-out z-40
    ${isOpen ? "translate-x-0 shadow-lg" : "-translate-x-full"}
    flex flex-col lg:h-screen lg:fixed lg:top-[90px] lg:left-0
    font-sans
  `;

  // A new component or refactored JSX for the tile card item.
  // This replaces the old TileDetail component usage.
  const TileCard = ({ image, title, size, details, onClick }) => {
    // The image shows a different structure than what's available in the props.
    // I'll create a new component here to match the image structure.
    return (
      <div
        onClick={onClick}
        className="flex items-center gap-4 py-3 px-4 rounded-xl border border-gray-300 bg-white cursor-pointer hover:shadow-md transition-shadow"
      >
        <div className="w-20 h-20 flex-shrink-0">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
        <div className="flex-1 min-w-0">
          {" "}
          {/* Use flex-1 and min-w-0 to prevent overflow */}
          <h3 className="text-[14px] font-semibold text-[#986543] font-sans truncate">
            {title}
          </h3>
          <p className="text-sm text-gray-500 truncate font-sans">{size}</p>{" "}
          {/* Truncate for long strings */}
          <p className="text-sm text-gray-400 truncate font-sans">{details}</p>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className={sidebarClasses}>
        <p className="text-gray-600 font-sans">Loading tiles...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={sidebarClasses}>
        <p className="font-bold text-red-600 font-sans">Error loading products:</p>
        <p className="text-red-600 font-sans">{error}</p>
        <p className="text-sm mt-2 text-red-600 font-sans">
          Please check your network connection and API credentials.
        </p>
      </div>
    );
  }

  if (!tiles || tiles.length === 0) {
    return (
      <div className={sidebarClasses}>
        <p className="text-gray-600 font-sans">No tiles found.</p>
      </div>
    );
  }

  return (
    <div className={sidebarClasses}>
      {/* Header with Title and Description */}
      <div className="mb-6">
        <div className="flex justify-between items-center lg:hidden">
          <h1 className="text-2xl font-semibold text-[#986543] font-sans">
            Flooring Visualiser
          </h1>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-900"
            aria-label="Close sidebar"
          >
            <IoClose className="h-7 w-7" />
          </button>
        </div>
        <h1 className="hidden lg:block text-[20px] font-semibold text-[#986543] font-sans">
          Flooring Visualiser
        </h1>
        <p className="text-sm text-gray-500 mt-2 font-sans">
          Browse our premium collection and see how each flooring looks in your
          space
        </p>
      </div>

      {/* Search Input */}
      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <IoSearch className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#6B4B3E] focus:border-transparent font-sans"
          placeholder="Search products..."
          onChange={handleSearchChange}
        />
      </div>

      {/* Category/Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-6 font-sans">
        {" "}
        {/* Removed `overflow-x-auto` and `no-scrollbar` */}
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 rounded-full px-2 py-[2px] text-[12px] font-medium transition whitespace-nowrap
                      ${
                        activeCategory === cat
                          ? "bg-[#986543] text-white"
                          : "bg-[#f1f5f7] border border-gray-300 text-gray-600 hover:bg-gray-50"
                      }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Scrollable Tile List Container */}
      <div className="flex-grow overflow-y-auto space-y-4 pr-2 custom-scrollbar font-sans">
        {filteredTiles.map((tile) => (
          <TileCard
            key={tile.id}
            image={tile.image}
            title={tile.title}
            size={tile.size}
            details={tile.details} // Assuming a 'details' prop is available
            onClick={() => onTileClick(tile)}
          />
        ))}
        {filteredTiles.length === 0 && (
          <p className="text-gray-500 text-center mt-8 font-sans">
            No tiles found for this selection.
          </p>
        )}
      </div>
    </div>
  );
};

export default Sidebar;