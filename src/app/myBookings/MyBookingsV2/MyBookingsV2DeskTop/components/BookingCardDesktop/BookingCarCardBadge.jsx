import { bookingStatusMap } from "@/utils/searchEngineMap";
import React from "react";
import { LuHistory } from "react-icons/lu";

const badgesVariantStyle = {
  CONFIRMED: "bg-[#7878FF]",
  CANCELLED: "bg-[#E11300]",
  COMPLETED: "bg-[#31B79E]",
};

const BookingCarCardBadge = ({ status, text, bookingStatus }) => {
  return (
    <>
      <button
        className={`absolute  -top-[4.5%] left-[2%] w-fit text-[#FFFFFF] text-[16px] font-semibold  px-4 py-1 rounded-[12px] flex items-center gap-2 ${badgesVariantStyle[bookingStatus]}`}
      >
        {/* CLOCK ICON */}
        {bookingStatus === bookingStatusMap.CONFIRMED && (
          <LuHistory fontSize={20} />
        )}

        {text}
      </button>
    </>
  );
};

export default BookingCarCardBadge;
