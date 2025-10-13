// Visualizer.js
import React, { useState, useCallback, useRef, useEffect } from "react";
import Sidebar from "../components/sidebar.jsx";
import ImagePreview from "../components/ImagePreview.jsx";
import RoomBottomSheet from "../popup/RoomBottomSheet.jsx";
import ChangeRoom from "../components/ChangeRoom.jsx";
import TileInfoBlock from "../components/TilesInfoBlock.jsx";
import PlaceOrderButton from "../components/PlaceOrder.jsx";
import LoaderPage from "../Loader/LoaderPage.jsx";
import { IoFilter } from "react-icons/io5";

// New component for the room category buttons
const RoomCategoryButtons = ({
  categories,
  onSelectCategory,
  activeCategory,
}) => {
  return (
    <div className="flex flex-wrap items-center bg-gray-100 p-2 rounded-lg gap-2 font-sans">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors
            ${
              activeCategory === category
                ? "bg-white text-gray-800 shadow"
                : "text-gray-600 hover:bg-white"
            }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

const Visualizer = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedMainImage, setSelectedMainImage] = useState(null);
  const [selectedTileFullData, setSelectedTileFullData] = useState(null);
  const [isRoomBottomSheetOpen, setIsRoomBottomSheetOpen] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showMobileTileList, setShowMobileTileList] = useState(false);
  const [activeRoomCategory, setActiveRoomCategory] = useState("Kitchen");

  const [allTilesData, setAllTilesData] = useState([]);
  const [allAggregatedRoomImages, setAllAggregatedRoomImages] = useState({});

  const [lastSelectedImageInfo, setLastSelectedImageInfo] = useState(null);

  const imagePreviewRef = useRef(null);
  const initialTileSetRef = useRef(false);

  useEffect(() => {
    const loadInitialData = async () => {
      console.log("Visualizer: Simulating initial data load...");
      await new Promise((resolve) => setTimeout(resolve, 2500));
      setIsLoading(false);
      console.log("Visualizer: Initial data loaded. Hiding loader.");
    };
    loadInitialData();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      setIsRoomBottomSheetOpen(true);
    }
  }, [isLoading]);

  useEffect(() => {
    if (allTilesData.length > 0) {
      const aggregatedImages = {};
      allTilesData.forEach((tile) => {
        if (tile.acfRoomImages) {
          for (const category in tile.acfRoomImages) {
            if (
              Object.prototype.hasOwnProperty.call(tile.acfRoomImages, category)
            ) {
              if (!aggregatedImages[category]) {
                aggregatedImages[category] = new Set();
              }
              tile.acfRoomImages[category].forEach((imageUrl) => {
                aggregatedImages[category].add(imageUrl);
              });
            }
          }
        }
      });
      const finalAggregatedImages = {};
      for (const category in aggregatedImages) {
        finalAggregatedImages[category] = Array.from(
          aggregatedImages[category]
        );
      }
      setAllAggregatedRoomImages(finalAggregatedImages);
      const categories = Object.keys(finalAggregatedImages);
      if (
        !lastSelectedImageInfo &&
        categories.length > 0 &&
        finalAggregatedImages[categories[0]] &&
        finalAggregatedImages[categories[0]].length > 0
      ) {
        setLastSelectedImageInfo({ category: categories[0], index: 0 });
        setActiveRoomCategory(categories[0]);
      }
    }
  }, [allTilesData, lastSelectedImageInfo]);

  const handleRoomImageClick = (imageUrl, categoryName, imageIndex) => {
    setSelectedMainImage({
      src: imageUrl,
      alt: `${categoryName} application image`,
    });
    setLastSelectedImageInfo({ category: categoryName, index: imageIndex });
    setIsRoomBottomSheetOpen(false);
    setActiveRoomCategory(categoryName);
    if (!selectedTileFullData && allTilesData.length > 0) {
      setSelectedTileFullData(allTilesData[0]);
    }
  };

  const handleRoomCategoryClick = (categoryName) => {
    setActiveRoomCategory(categoryName);
    if (selectedTileFullData) {
      const roomImages = selectedTileFullData.acfRoomImages?.[categoryName];
      if (roomImages && roomImages.length > 0) {
        setSelectedMainImage({
          src: roomImages[0],
          alt: `${selectedTileFullData.title} in ${categoryName}`,
        });
        setLastSelectedImageInfo({ category: categoryName, index: 0 });
      } else {
        setSelectedMainImage(null);
        setLastSelectedImageInfo({ category: categoryName, index: 0 });
      }
    }
  };

  const handleTileSelection = useCallback(
    (tile) => {
      setSelectedTileFullData(tile);
      let imageToDisplay = tile.image;
      if (
        lastSelectedImageInfo &&
        tile.acfRoomImages &&
        tile.acfRoomImages[lastSelectedImageInfo.category]
      ) {
        const roomImages = tile.acfRoomImages[lastSelectedImageInfo.category];
        const preferredIndex = lastSelectedImageInfo.index;
        if (roomImages.length > preferredIndex && preferredIndex !== null) {
          imageToDisplay = roomImages[preferredIndex];
        } else if (roomImages.length > 0) {
          imageToDisplay = roomImages[0];
        }
      } else if (tile.acfRoomImages) {
        const categoriesForTile = Object.keys(tile.acfRoomImages);
        if (categoriesForTile.length > 0) {
          const firstCategoryForTile = categoriesForTile[0];
          const roomImagesForTile = tile.acfRoomImages[firstCategoryForTile];
          if (roomImagesForTile && roomImagesForTile.length > 0) {
            imageToDisplay = roomImagesForTile[0];
          }
        }
      }
      setSelectedMainImage({
        src: imageToDisplay,
        alt: tile.title || "Selected Tile",
      });
      setIsRoomBottomSheetOpen(false);
    },
    [lastSelectedImageInfo]
  );

  const handleTileClick = (tile) => {
    handleTileSelection(tile);
    setShowMobileTileList(false);
    setIsSidebarOpen(false);
    if (window.innerWidth < 1024) {
      setTimeout(() => {
        if (imagePreviewRef.current) {
          imagePreviewRef.current.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 300);
    }
  };

  const handleInitialTileSelect = useCallback((tile, allTiles) => {
    if (!initialTileSetRef.current) {
      setAllTilesData(allTiles);
      setSelectedTileFullData(tile);
      let imageToDisplay = tile.image;
      if (tile.acfRoomImages) {
        const categoriesForTile = Object.keys(tile.acfRoomImages);
        if (categoriesForTile.length > 0) {
          imageToDisplay = tile.acfRoomImages[categoriesForTile[0]][0];
        }
      }
      setSelectedMainImage({
        src: imageToDisplay,
        alt: tile.title || "Selected Tile",
      });
      initialTileSetRef.current = true;
    }
  }, []);

  const handleOpenRoomBottomSheet = () => {
    setIsRoomBottomSheetOpen(true);
  };

  const handleCloseRoomBottomSheet = () => {
    setIsRoomBottomSheetOpen(false);
  };

  const handleDownloadPreview = () => {
    if (selectedMainImage && selectedMainImage.src) {
      const imageUrl = selectedMainImage.src;
      fetch(imageUrl)
        .then((response) => response.blob())
        .then((blob) => {
          const url = window.URL.createObjectURL(blob);
          const filename = selectedTileFullData?.title
            ? `${selectedTileFullData.title
                .replace(/[^a-z0-9]/gi, "_")
                .toLowerCase()}_preview.jpg`
            : "flooring_preview.jpg";
          const link = document.createElement("a");
          link.href = url;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);
        })
        .catch((error) => {
          console.error("Error downloading the image:", error);
          alert("Failed to download image. Please try again.");
        });
    } else {
      alert("No image selected to download.");
    }
  };

  const toggleMobileTileList = () => {
    setShowMobileTileList((prev) => !prev);
    if (!showMobileTileList) {
      setIsSidebarOpen(false);
    }
  };

  if (isLoading) {
    return <LoaderPage />;
  }

  const roomCategories = allAggregatedRoomImages
    ? Object.keys(allAggregatedRoomImages)
    : [];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Parent container changed to flexbox for desktop */}
      <div className="flex flex-col lg:flex-row">
        {/* Sidebar with fixed width for Desktop */}
        <div className="hidden lg:block w-[330px] flex-shrink-0 md:border-r md:border-r-[rgb(229,231,235)] lg:border-r lg:border-r-[rgb(229,231,235)]">
          <Sidebar
            onTileClick={handleTileClick}
            onInitialTileSelect={handleInitialTileSelect}
            isOpen={true}
            onClose={() => setIsSidebarOpen(false)}
          />
        </div>

        {/* Mobile Sidebar Overlay and Menu */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}
        <div className="lg:hidden">
          <Sidebar
            onTileClick={handleTileClick}
            onInitialTileSelect={handleInitialTileSelect}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
        </div>

        {/* Main Content Area - now uses flex-1 to fill remaining space */}
        <div className="lg:flex-1 lg:pt-[90px] lg:pd-[50px] pt-6 md:px-8 ">
          {/* Mobile Header (Visible on Mobile) */}
<div className="flex justify-between items-center lg:hidden mb-6 sm:py-3 px-4 sm:px-6">
            <h1 className="text-xl md:text-2xl font-bold text-[#986543] font-sans">
              Flooring Visualiser
            </h1>
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition-colors font-sans"
            >
              <IoFilter />
              <span>Browse</span>
            </button>
          </div>

          <div className="hidden lg:flex flex-col lg:flex-row justify-between items-start mb-6 lg:pb-4 border-b border-gray-200">
            <div className="flex flex-col lg:w-full">
              <TileInfoBlock selectedTileFullData={selectedTileFullData} />

              <div className="flex flex-col lg:flex-row justify-between gap-4 w-full lg:w-full">
                <RoomCategoryButtons
                  categories={roomCategories}
                  onSelectCategory={handleRoomCategoryClick}
                  activeCategory={activeRoomCategory}
                />

                <ChangeRoom
                  selectedTile={selectedTileFullData}
                  onOpenRoomBottomSheet={handleOpenRoomBottomSheet}
                />
              </div>
            </div>
          </div>

          {/* Mobile Info Blocks and Room Selection Buttons */}
          <div className="lg:hidden flex flex-col mb-4 space-y-4 px-4 sm:px-6">
            <TileInfoBlock selectedTileFullData={selectedTileFullData} />
            <RoomCategoryButtons
              categories={roomCategories}
              onSelectCategory={handleRoomCategoryClick}
              activeCategory={activeRoomCategory}
            />
            <ChangeRoom
              selectedTile={selectedTileFullData}
              onOpenRoomBottomSheet={handleOpenRoomBottomSheet}
            />
          </div>

          <ImagePreview
            image={selectedMainImage?.src}
            altText={selectedMainImage?.alt}
            ref={imagePreviewRef}
          />

          <div className="flex flex-col sm:flex-row justify-center md:justify-end items-center gap-4 mt-6 pb-6">
            <button
              onClick={handleDownloadPreview}
              className="flex items-center justify-center text-[#6B4B3E] sm:justify-start sm:items-center px-4 py-2 rounded-md transition duration-200 whitespace-nowrap w-full sm:w-auto font-sans"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                ></path>
              </svg>
              Download Preview
            </button>
            <div className="flex flex-row justify-center sm:justify-end items-center gap-4 w-full sm:w-auto">
            <button
  className="border border-[#4b3621] text-[#4b3621] px-4 py-2 rounded-md hover:bg-[#4b3621] hover:text-white transition duration-200 whitespace-nowrap flex-grow sm:flex-grow-0 font-sans"
  onClick={() => window.location.href = "https://livingbyrs.com/become-supplier"} // replace with your URL
>
  Get In Touch
</button>

            <PlaceOrderButton
  productSlugUrl={selectedTileFullData?.link?.replace(
    'https://admin.livingbyrs.com',
    'https://livingbyrs.com'
  )}
/>

            </div>
          </div>
        </div>
      </div>

      <RoomBottomSheet
        isOpen={isRoomBottomSheetOpen}
        onClose={handleCloseRoomBottomSheet}
        allRoomImagesByCategories={allAggregatedRoomImages}
        currentProductAcfImages={selectedTileFullData?.acfRoomImages}
        onSelectRoomImage={handleRoomImageClick}
        isLoading={isLoading}
        lastSelectedImageInfo={lastSelectedImageInfo}
      />
    </div>
  );
};

export default Visualizer;