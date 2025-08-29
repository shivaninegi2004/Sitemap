import React from "react";

const BookingInfoText = ({ bookingInfo }) => {
  return (
    <div className="flex flex-col gap-2">
      <BookingInfoTextItem
        labelText={`Booking Id`}
        value={bookingInfo?.bookingId}
      />
      <BookingInfoTextItem
        labelText={`Booking Type `}
        value={bookingInfo?.bookingType}
      />
      <BookingInfoTextItem
        labelText={`Cab Category`}
        value={bookingInfo?.cabCategory}
      />
      <BookingInfoTextItem
        labelText={`User Name `}
        value={bookingInfo?.userName}
      />
      <BookingInfoTextItem
        labelText={`Booking OTP`}
        value={bookingInfo?.bookingOtp}
      />
    </div>
  );
};

export default BookingInfoText;

const BookingInfoTextItem = ({ labelText, value }) => {
  return (
    <>
      <div className="flex gap-1 font-semibold text-[16px] text-[#929292]">
        <span className="whitespace-nowrap">{labelText}</span> :{" "}
        <span className="text-[#7878FF]">{value}</span>
      </div>
    </>
  );
};
