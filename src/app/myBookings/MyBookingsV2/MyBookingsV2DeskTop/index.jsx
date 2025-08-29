import React, { useState } from "react";
import HeroBookingSection from "../../HeroBookingSection";
import BookingStatusBarDeskTopV2 from "../components/BookingStatusBarDeskTopV2/BookingStatusBarDeskTopV2";
import BookingCardSkeleton from "./components/BookingCardSkeleton/BookingCardSkeleton";
import Container from "@/components/Container/Container";
import { bookingStatusMap } from "@/utils/searchEngineMap";
import MyBookingListContainer from "./components/MyBookingListContainer/MyBookingListContainer";

const MyBookingsV2DeskTop = ({
  isLoading,
  myBookingList,
  error,
  bookingStatus,
  onClick,
}) => {
  return (
    <div className="flex flex-col gap-4">
      <HeroBookingSection />
      <BookingStatusBarDeskTopV2
        bookingStatus={bookingStatus}
        onClick={onClick}
      />
      <Container>
        <div className="flex flex-col gap-3 w-full mt-12">
          {isLoading && (
            <>
              {Array.from({ length: 3 }).map((_, i) => (
                <BookingCardSkeleton key={i} />
              ))}
            </>
          )}

          {/*  */}
          {/* BOOKING LISTING */}
          {!isLoading && (
            <MyBookingListContainer
              myBookingList={myBookingList}
              bookingStatus={bookingStatus}
            />
          )}
        </div>
      </Container>
    </div>
  );
};

export default MyBookingsV2DeskTop;
