import CarSVGOrange from "@/assets/image/directions_car.svg";
import CarSVGGray from "@/assets/image/directions_car_gray.svg";
import { bookingStatusMap } from "@/utils/searchEngineMap";

import React from "react";

const BookingStatusBarDeskTopV2 = ({ bookingStatus, onClick }) => {
  return (
    <div>
      <div className="w-full flex items-center justify-center relative">
        <div
          name="selectBookingType"
          className="flex bg-white rounded-[12px] w-fit py-8 px-12 gap-6 text-[24px] font-semibold absolute -top-[50%] -translate-y-[50%]"
        >
          <BarOptiobBtn
            bookingStatus={bookingStatus}
            onClick={onClick}
            text="Upcoming"
            value={bookingStatusMap.CONFIRMED}
          />
          <BarOptiobBtn
            bookingStatus={bookingStatus}
            onClick={onClick}
            text="Cancelled"
            value={bookingStatusMap.CANCELLED}
          />
          <BarOptiobBtn
            bookingStatus={bookingStatus}
            onClick={onClick}
            text="Completed"
            value={bookingStatusMap.COMPLETED}
          />
        </div>
      </div>
    </div>
  );
};

export default BookingStatusBarDeskTopV2;

const BarOptiobBtn = ({ bookingStatus, onClick = () => {}, text, value }) => {
  return (
    <>
      <button
        className={`border-none outline-none rounded-[12px] ${
          bookingStatus == value ? "bg-[#FFEDDD]" : "bg-[#F5f5f5]"
        }  text-center py-3 px-4 flex items-center justify-center gap-2`}
        onClick={() => {
          onClick(value);
        }}
      >
        <img
          src={bookingStatus == value ? CarSVGOrange.src : CarSVGGray.src}
          alt="MyBookingSVG"
        />
        <span
          className={
            bookingStatus == value
              ? "text-transparent bg-clip-text bg-gradient-to-r from-[#EB840C] to-[#EF5600]"
              : "text-[#888888]"
          }
        >
          {text}
        </span>
      </button>
    </>
  );
};
