import React from "react";
import usewooTiles from "../hooks/usewooTiles";

const PlaceOrderButton = ({ productSlugUrl }) => {
  const { tiles, loading, error } = usewooTiles();

  if (loading) return null; // or a loader
  if (error) {
    console.warn("Error loading products:", error);
    return null;
  }

  if (!tiles || tiles.length === 0) return null;

  // Extract slug from the provided URL
  const slugMatch = productSlugUrl?.match(/\/product\/([^\/]+)\/?$/);
  const slug = slugMatch ? slugMatch[1] : null;

  // Find the product in tiles by slug
  const product = tiles.find((t) => t.link.includes(slug));

  const productUrl = product ? `https://livingbyrs.com/product/${product.id}` : null;

  const handleClick = () => {
    if (productUrl) {
      window.open(productUrl, "_blank", "noopener noreferrer");
    } else {
      console.warn("Product URL not found for slug:", slug);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`bg-[#4b3621] text-white px-4 py-2 rounded-md hover:bg-[#6a4f3b] transition duration-200 whitespace-nowrap
                  ${!productUrl ? "opacity-50 cursor-not-allowed" : ""}`}
      disabled={!productUrl}
    >
      More Info
    </button>
  );
};

export default PlaceOrderButton;
