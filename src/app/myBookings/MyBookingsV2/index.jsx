import React, { useState } from "react";
import MyBookingsV2DeskTop from "./MyBookingsV2DeskTop";
import useGetMyBookings from "./hooks/useGetMyBookings";
import { bookingStatusMap } from "@/utils/searchEngineMap";

const MyBookingsV2 = () => {
  const { isLoading, myBookingList, error } = useGetMyBookings();
  const [bookingStatus, setBookingStatus] = useState(
    bookingStatusMap.CONFIRMED
  );

  const changeBookingStatusHandler = (val) => {
    setBookingStatus(val);
  };

  const filterMyBookingWithBookingStatus = myBookingList.filter(
    (el) => el?.BookingStatus === bookingStatus
  );

  // const 

  return (
    <>
      <MyBookingsV2DeskTop
        isLoading={isLoading}
        // myBookingList={myBookingList}
        myBookingList={filterMyBookingWithBookingStatus}
        error={error}
        bookingStatus={bookingStatus}
        onClick={changeBookingStatusHandler}
      />
    </>
  );
};

export default MyBookingsV2;
