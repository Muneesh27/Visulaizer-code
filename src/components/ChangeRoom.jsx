// src/components/ChangeRoom.jsx
import React from "react";

const ChangeRoom = ({ selectedTile, onOpenRoomBottomSheet }) => {
  const isDisabled = !selectedTile || Object.keys(selectedTile.acfRoomImages || {}).length === 0;

  return (
    <button
      onClick={onOpenRoomBottomSheet} // Call the function passed from parent
      className={`border border-[#4b3621] text-[#4b3621] px-4 py-2 rounded-md hover:bg-[#4b3621] hover:text-white transition duration-200 whitespace-nowrap flex-grow sm:flex-grow-0
                  ${isDisabled ? "opacity-50 cursor-not-allowed" : "hover:bg-[#4b3621] hover:text-white"}`}
      disabled={isDisabled}
    >
      Change Room View
    </button>
  );
};

export default ChangeRoom;