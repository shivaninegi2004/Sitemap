import React from "react";
import CarImage from "./CarImage";
import BookingInfoText from "./BookingInfoText";
import ManageMyBooking from "./ManageMyBooking";

const BookingnfoTopDesktopV2 = ({ carUrl, bookingInfo }) => {
  return (
    <div className="flex gap-2 justify-between items-start">
      <div className="flex gap-2 w-3/4">
        <CarImage carUrl={carUrl} />
        <BookingInfoText bookingInfo={bookingInfo} />
      </div>
      <ManageMyBooking />
    </div>
  );
};

export default BookingnfoTopDesktopV2;
