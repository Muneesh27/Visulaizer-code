import React, { forwardRef, useState, useEffect, useRef, useCallback } from 'react';

const ImagePreview = forwardRef(({ image, altText }, ref) => {
  const [isMagnifying, setIsMagnifying] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [isImageLoading, setIsImageLoading] = useState(true);
  
  // Refs for the container and the actual image element
  const containerRef = useRef(null);
  const imgRef = useRef(null);

  // This function combines the forwarded ref with the internal ref
  const setCombinedRef = useCallback((node) => {
    containerRef.current = node;
    if (typeof ref === 'function') {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  }, [ref]);

  // Reset loading state when the image prop changes
  useEffect(() => {
    if (image) {
      setIsImageLoading(true);
    }
  }, [image]);

  const displayImage = image || 'https://placehold.co/800x600/E0E0E0/333333?text=Select+a+Flooring+Tile';
  const displayAltText = altText || 'No flooring tile selected';
  
  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current || !imgRef.current) return;
    
    // Get the position and dimensions of the container
    const containerRect = containerRef.current.getBoundingClientRect();
    
    // Calculate the cursor's position relative to the container
    const x = e.clientX - containerRect.left;
    const y = e.clientY - containerRect.top;
    
    // Update the zoom position as a percentage of the container's dimensions
    setZoomPosition({ 
      x: (x / containerRect.width) * 100, 
      y: (y / containerRect.height) * 100 
    });
  }, []);
  
  const handleMouseEnter = useCallback(() => {
    // Enable magnifying only if there is a loaded image
    if (!isImageLoading && image) {
        setIsMagnifying(true);
    }
  }, [isImageLoading, image]);
  
  const handleMouseLeave = useCallback(() => {
    setIsMagnifying(false);
  }, []);

  const handleImageLoad = useCallback(() => {
    setIsImageLoading(false);
  }, []);

  const handleImageError = useCallback(() => {
    setIsImageLoading(false);
  }, []);

  // --- NEW: LOGIC TO CALCULATE BACKGROUND SIZE FOR CORRECT ASPECT RATIO ZOOM ---
  const getBackgroundSize = () => {
    if (!imgRef.current || !containerRef.current) {
      return '200%'; // Default zoom level
    }

    const img = imgRef.current;
    const container = containerRef.current;

    const imgAspectRatio = img.naturalWidth / img.naturalHeight;
    const containerAspectRatio = container.clientWidth / container.clientHeight;

    const zoomFactor = 2; // Magnify by 2x

    // If the image is wider than the container (relative to their aspect ratios),
    // the image's height is the limiting dimension for `object-cover`.
    if (imgAspectRatio > containerAspectRatio) {
      const scaledImgWidth = container.clientHeight * imgAspectRatio;
      return `${scaledImgWidth * zoomFactor}px auto`;
    } 
    // Otherwise, the image's width is the limiting dimension.
    else {
      const scaledImgHeight = container.clientWidth / imgAspectRatio;
      return `auto ${scaledImgHeight * zoomFactor}px`;
    }
  };

  return (
    <div
      ref={setCombinedRef}
      tabIndex="0"
      className="bg-gray-100 rounded-lg shadow-lg flex-1 flex justify-center items-center overflow-hidden
                 min-h-[300px] w-full h-[60vh] md:h-[70vh] lg:h-[80vh]
                 relative focus:outline-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {isImageLoading ? (
        <div className="flex flex-col items-center justify-center text-gray-500">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900 mb-4"></div>
          <p className="text-lg font-medium">Loading image...</p>
        </div>
      ) : (
        <>
          <img
            ref={imgRef}
            src={displayImage}
            alt={displayAltText}
            className="w-full h-full object-cover select-none pointer-events-none"
          />
          
          {isMagnifying && (
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: `url(${displayImage})`,
                // This new function calculates the correct background size
                backgroundSize: getBackgroundSize(),
                backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                // Prevents the background from repeating if something goes wrong
                backgroundRepeat: 'no-repeat',
              }}
            />
          )}
        </>
      )}

      {/* Hidden image preloader to manage loading state */}
      {image && isImageLoading && (
        <img
          src={image}
          alt=""
          className="hidden"
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
      )}
    </div>
  );
});

export default ImagePreview;
