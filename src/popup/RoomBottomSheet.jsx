// src/popup/RoomBottomSheet.jsx
import React, { useState, useEffect, useMemo } from "react";
import { CheckCircleIcon } from '@heroicons/react/24/solid';

const RoomBottomSheet = ({ isOpen, onClose, allRoomImagesByCategories, onSelectRoomImage, isLoading, currentProductAcfImages, lastSelectedImageInfo }) => {

  // Hardcode the main categories to "Residential", "Commercial"
  const mainCategories = ["Residential", "Commercial"];

  const [activeCategory, setActiveCategory] = useState(null);
  const [activeTag, setActiveTag] = useState(null); // State for active sub-category tag
  const [activeRoomImage, setActiveRoomImage] = useState(null); // New state to track the currently selected room image
  const [loading, setLoading] = useState(true); // New state for content loading

  // Memoize the processed data structure to avoid re-calculating on every render
  const processedCategoriesData = useMemo(() => {
    const data = {
      "Residential": {
        tags: [],
        imagesByTag: {}
      },
      "Commercial": {
        tags: [],
        imagesByTag: {}
      }
    };

    const residentialTagsList = ["Kitchen", "Bedroom", "Living Room", "Bathroom"  ]; // Added office here to align with the image
    const commercialTagsList = ["Commercial", "Office", "Shop", "Office"];

    if (allRoomImagesByCategories) {
      Object.keys(allRoomImagesByCategories).forEach(key => {
        // Find which main category the tag belongs to
        const residentialTag = residentialTagsList.find(tag => key.toLowerCase().includes(tag.toLowerCase()));
        const commercialTag = commercialTagsList.find(tag => key.toLowerCase().includes(tag.toLowerCase()));

        if (residentialTag) {
          data.Residential.tags.push(key);
          data.Residential.imagesByTag[key] = allRoomImagesByCategories[key];
        } else if (commercialTag) {
          data.Commercial.tags.push(key);
          data.Commercial.imagesByTag[key] = allRoomImagesByCategories[key];
        }
      });
    }

    data.Residential.tags.sort();
    data.Commercial.tags.sort();

    return data;
  }, [allRoomImagesByCategories]);

  // Effect 1: Handles setting the initial activeCategory when the sheet opens or loading state changes
  useEffect(() => {
    if (!isOpen) { // Only reset if the sheet is explicitly closing
        setActiveCategory(null);
        setActiveTag(null);
        setActiveRoomImage(null); // Reset active image
        setLoading(true); // Reset loading state
      }
    if (isOpen && activeCategory === null) {
      setActiveCategory("Residential");
    }
  }, [isOpen, activeCategory]);

  // Effect 2: Handles setting the activeTag and activeRoomImage
  useEffect(() => {
    // Determine the loading state based on the presence of currentProductAcfImages
    const isProductImagesLoaded = currentProductAcfImages && Object.keys(currentProductAcfImages).length > 0;
    setLoading(!isProductImagesLoaded);

    if (!activeCategory || !processedCategoriesData[activeCategory] || !isProductImagesLoaded) {
      setActiveTag(null);
      setActiveRoomImage(null);
      return;
    }

    const tagsForCurrentMainCategory = processedCategoriesData[activeCategory].tags;
    let newActiveTag = null;
    let newActiveRoomImage = null;

    // Priority 1: Use the lastSelectedImageInfo if it's valid
    if (lastSelectedImageInfo?.category && tagsForCurrentMainCategory.includes(lastSelectedImageInfo.category) && lastSelectedImageInfo?.image) {
        newActiveTag = lastSelectedImageInfo.category;
        newActiveRoomImage = lastSelectedImageInfo.image;
    }

    // Priority 2: If Priority 1 didn't work, find the first available tag and image for the current product
    if (!newActiveTag) {
      for (const tag of tagsForCurrentMainCategory) {
        if (currentProductAcfImages[tag] && currentProductAcfImages[tag].length > 0) {
          newActiveTag = tag;
          newActiveRoomImage = currentProductAcfImages[tag][0]; // Select the first image
          break;
        }
      }
    }

    // Priority 3: Fallback to the first tag in the category if no product-specific tag found
    if (!newActiveTag && tagsForCurrentMainCategory.length > 0) {
      newActiveTag = tagsForCurrentMainCategory[0];
    }
    
    if (newActiveTag && newActiveTag !== activeTag) {
      setActiveTag(newActiveTag);
    }
    if (newActiveRoomImage && newActiveRoomImage !== activeRoomImage) {
      setActiveRoomImage(newActiveRoomImage);
    } else if (!newActiveRoomImage && activeRoomImage !== null) {
      setActiveRoomImage(null);
    }

  }, [activeCategory, processedCategoriesData, currentProductAcfImages, lastSelectedImageInfo]);

  // Handler for selecting a new room image
  const handleSelectRoomImage = (image, tag, index) => {
    setActiveRoomImage(image);
  };
  
  // Handler for the "Apply" button
  const handleApply = () => {
    if (activeRoomImage) {
      onSelectRoomImage(activeRoomImage, activeTag);
      onClose();
    }
  };

  // If the sheet is not open, render nothing
  if (!isOpen) {
    return null;
  }
  
  // Get data for the currently active main category from the processed data
  const currentCategoryData = activeCategory ? processedCategoriesData[activeCategory] : null;

  // Determine which images to display based on the activeTag and the CURRENTLY SELECTED PRODUCT
  let imagesToDisplay = [];
  let availableTags = [];

  if (currentCategoryData) {
      availableTags = ['All', ...currentCategoryData.tags];

      if (activeTag === 'All') {
          // If "All" is active, gather images from all tags in the current category
          imagesToDisplay = availableTags.slice(1).flatMap(tag => {
              const tagImages = currentProductAcfImages[tag] || [];
              return tagImages.map(image => ({
                  url: image,
                  tag: tag,
                  name: tag
              }));
          });
      } else if (activeTag && currentProductAcfImages) {
          // If a specific tag is active, display its images
          imagesToDisplay = (currentProductAcfImages[activeTag] || []).map(image => ({
              url: image,
              tag: activeTag,
              name: activeTag
          }));
      }
  }


  return (
    <div
      className="fixed inset-0 z-50 bg-[#00000073] bg-opacity-80 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-5xl max-h-[90vh] rounded-2xl p-8 shadow-lg overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-[#6B4B3E]">Choose Your Space</h2>
            <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 text-3xl leading-none"
                aria-label="Close"
            >
                &times;
            </button>
        </div>

        {/* Main Category Buttons */}
        <div className="flex mb-6 p-1 bg-gray-100 rounded-full w-fit">
            {mainCategories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`flex-shrink-0 rounded-full px-6 py-2 text-sm font-medium transition whitespace-nowrap
                        ${
                            activeCategory === cat
                                ? "bg-[#6B4B3E] text-white"
                                : "text-gray-500 hover:text-gray-700"
                        }`}
                >
                    {cat}
                </button>
            ))}
        </div>

        {/* Categories Section */}
        <div className="mb-6">
            <p className="text-gray-500 text-sm font-semibold mb-2">Category</p>
            <div className="flex flex-wrap gap-2 overflow-x-auto no-scrollbar">
                {availableTags.map((tag) => (
                    <button
                        key={tag}
                        onClick={() => setActiveTag(tag)}
                        className={`flex-shrink-0 border rounded-full px-4 py-2 text-sm font-medium transition whitespace-nowrap
                            ${
                                activeTag === tag
                                    ? "bg-[#6B4B3E] text-white"
                                    : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                            }`}
                    >
                        {tag}
                    </button>
                ))}
            </div>
        </div>
        
        {/* Room Size section is intentionally left out based on user request */}

        {/* Select Room Section & Image Grid */}
        <div className="mb-6">
            <p className="text-gray-500 text-sm font-semibold mb-4">Select Room</p>
            {loading ? (
                <div className="flex flex-col justify-center items-center h-full text-gray-700">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-[#D4B996]"></div>
                    <p className="mt-4 text-lg font-medium">Loading room images...</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-5">
                    {imagesToDisplay.length > 0 ? (
                        imagesToDisplay.map((imageObj, index) => (
                            <div
                                key={imageObj.url}
                                className={`rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer relative
                                    ${activeRoomImage === imageObj.url ? 'ring-2 ring-offset-2 ring-[#D4B996]' : ''}`}
                                onClick={() => handleSelectRoomImage(imageObj.url, imageObj.tag, index)}
                            >
                                <img
                                    src={imageObj.url}
                                    alt={imageObj.name}
                                    className="w-full h-40 object-cover"
                                />
                                {/* Checkmark for selected image */}
                                {activeRoomImage === imageObj.url && (
                                    <CheckCircleIcon className="absolute top-2 right-2 w-8 h-8 text-[#D4B996] drop-shadow-lg" />
                                )}
                                {/* Image label */}
                                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2 text-center text-sm font-medium">
                                    {imageObj.name}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full flex flex-col justify-center items-center py-10 text-gray-500">
                            <p className="mt-3 text-lg font-serif font-bold text-[#6B4B3E]">No images available for this selection.</p>
                        </div>
                    )}
                </div>
            )}
        </div>

        {/* Footer/Action Buttons */}
        <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
            <div className="flex items-center">
                <input type="checkbox" id="rememberSession" className="form-checkbox text-[#6B4B3E] h-4 w-4 rounded" />
                <label htmlFor="rememberSession" className="ml-2 text-sm text-gray-700">Remember for this session</label>
            </div>
            <div className="flex gap-4">
                <button
                    onClick={onClose}
                    className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
                >
                    Cancel
                </button>
                <button
                    onClick={handleApply}
                    className="px-6 py-2 bg-[#6B4B3E] text-white rounded-lg font-medium hover:bg-[#5a3e35]"
                    disabled={!activeRoomImage}
                >
                    Apply
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default RoomBottomSheet;