import React from "react";
import BookingCardDesktop from "../BookingCardDesktop";

const MyBookingListContainer = ({ myBookingList, bookingStatus }) => {
  return (
    <>
      <div className="flex flex-col gap-8 relative">
        {Array.isArray(myBookingList) &&
          myBookingList.map((item, i) => {
            return (
              <BookingCardDesktop
                key={i}
                item={item}
                bookingStatus={bookingStatus}
              />
            );
          })}
      </div>
    </>
  );
};

export default MyBookingListContainer;
