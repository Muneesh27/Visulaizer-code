// src/components/TileDetail.jsx
import React from 'react';

const TileDetail = ({ image, title, size, details, price, detailLink, onClick, isSelected }) => {

  const cardClasses = `
    flex items-center gap-4 p-3 rounded-lg border cursor-pointer 
    transition-all duration-200 ease-in-out
    ${isSelected
      ? 'border-[#D4A77C] shadow-md' // Selected state styling
      : 'border-gray-300 hover:border-gray-400 hover:shadow-sm' // Unselected state styling
    }
  `;

  return (
    <div className={cardClasses} onClick={onClick}>
      {/* Image display */}
      <div className="w-16 h-16 flex-shrink-0 rounded-md overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={title || 'Product Image'}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs text-center">
            No Image
          </div>
        )}
      </div>

      {/* Product details */}
      <div className="flex-grow min-w-0">
        <h3 className="font-medium text-[14px] text-[#986543] leading-tight">
          {title}
        </h3>
        {size && (
          <p className="text-xs text-gray-600 leading-snug">
            {size}
          </p>
        )}
        {details && (
            <p className="text-xs text-gray-500 leading-snug">
                {details}
            </p>
        )}
        
        {/* Restored price and detail link props */}
        {price && (
          <p className="font-sans text-xs mt-1 text-gray-500">
            Price: ${parseFloat(price).toFixed(2)}
          </p>
        )}

        {detailLink && (
          <a
            href={detailLink}
            className="text-[#6B4B3E] hover:underline text-xs mt-1 inline-flex items-center font-sans font-medium"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            More Product Detail
            {/* Right Arrow Icon SVG */}
            <svg className="ml-1 w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </a>
        )}
      </div>
    </div>
  );
};

export default TileDetail;