import React from "react";
import JourneyPointsAndPackage from "./JourneyPointsAndPackage";
import BookingPricing from "./BookingPricing";

const BookingnfoBottomDesktopV2 = ({
  pickupJourneyPoint,
  dropJourneyPoint,
  isHourlyRental,
  hourlyJourneyPoint,
  paymentType,
  paidAmout,
  _id,
}) => {
  return (
    <div className="flex justify-between">
      {/* PICK UP */}
      <JourneyPointsAndPackage
        labelType={"Pick up"}
        place={pickupJourneyPoint?.locationText}
        value={pickupJourneyPoint.dateAndTime}
      />

      <>
        {/* DROP */}
        {isHourlyRental ? (
          <JourneyPointsAndPackage
            labelType={"Package"}
            value={hourlyJourneyPoint.pkgVal}
          />
        ) : (
          <JourneyPointsAndPackage
            labelType={"Drop"}
            place={dropJourneyPoint?.locationText}
            value={dropJourneyPoint?.dateAndTime}
          />
        )}
        {/* PACKAGE */}
      </>
      {/* PRICE */}
      <BookingPricing
        _id={_id}
        paymentType={paymentType}
        paidAmout={paidAmout}
      />
    </div>
  );
};

export default BookingnfoBottomDesktopV2;
