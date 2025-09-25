// src/components/PlaceOrderButton.jsx
import React from 'react';

const PlaceOrder = ({ productDetailLink }) => {
  const handleClick = () => {
    if (productDetailLink) {
      window.open(productDetailLink, '_blank', 'noopener noreferrer');
    } else {
      // Optional: Add a subtle alert or log if no link is available
      console.warn("No product detail link available for placing an order.");
      // You could also disable the button if productDetailLink is null/undefined
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`bg-[#4b3621] text-white px-4 py-2 rounded-md hover:bg-[#6a4f3b] transition duration-200 whitespace-nowrap flex-grow sm:flex-grow-0
                  ${!productDetailLink ? 'opacity-50 cursor-not-allowed' : ''}` // Added cursor-not-allowed
                 }
      disabled={!productDetailLink} // Disable button if no link
    >
      More Info
    </button>
  );
};

export default PlaceOrder;