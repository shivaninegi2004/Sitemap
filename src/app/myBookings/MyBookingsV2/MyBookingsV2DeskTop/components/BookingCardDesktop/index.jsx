import React from "react";
import BookingCarCardBadge from "./BookingCarCardBadge";
import BookingnfoTopDesktopV2 from "./BookingnfoTopDesktopV2";
import BookingnfoBottomDesktopV2 from "./BookingnfoBottomDesktopV2";
import { convertoLocalDateTimeWithLuxon, splitAndJoinStr } from "@/utils/util";
import { getDifferenceInDays } from "@/utils/commonFunction";

const BookingCardDesktop = ({ item, bookingStatus }) => {
  const {
    countryName,
    vehicle_details,
    order_reference_number,
    source,
    destination,
    trip_type_details,
    passenger,
    verification_code,
    start_time,
    end_time,
    timezone,
    reciept_id,
    package: packageID,
    BookingStatus: bookingStatusFromBackend,
    _id,
  } = item || {};

  const isGlobal = countryName && countryName?.toLowerCase() !== "india";

  const { carImageUrl, model } = vehicle_details || {}; // IN CASE OF INDIA
  const { vehicleImageLink } = vehicle_details?.fleet_id || {}; // IN CASE OF GLOBAL
  const { trip_type } = trip_type_details || {};
  const { paymentType, currency, fare_details } = reciept_id || {};
  const { amount_paid, total_fare } = fare_details || {};

  const { currencyName, currencyRate } = currency || {};

  const isHourlyRental = trip_type === "LOCAL_RENTAL";

  let packageIDArr = packageID?.split("_") || [];
  // const packageStr = `PKG ${packageIDArr[1]} ${packageIDArr[2]}`;
  let packageStr = ``;

  if (isHourlyRental) {
    packageStr = `PKG  ${packageIDArr[1]}km  ${packageIDArr[2]} hrs`;
  }

  const pickupDateTime = convertoLocalDateTimeWithLuxon({
    time: start_time,
    offSet: 0,
    timeZone: timezone,
  });

  const dropDateTime = convertoLocalDateTimeWithLuxon({
    time: end_time,
    offSet: 0,
    timeZone: timezone,
  });

  const { differenceInDays, status } = getDifferenceInDays(start_time);

  const bookingCardData = {
    carUrl: carImageUrl,
    _id: _id,
    bookingInfo: {
      bookingId: order_reference_number,
      bookingType: splitAndJoinStr(trip_type, "_", " "),
      cabCategory: model,
      userName: passenger?.firstName,
      bookingOtp: verification_code,
    },
    pickupJourneyPoint: {
      locationText: source?.address,
      dateAndTime: pickupDateTime,
    },
    dropJourneyPoint: {
      locationText: destination?.address,
      dateAndTime: dropDateTime,
    },
    hourlyJourneyPoint: {
      locationText: "Package",
      pkgVal: packageStr,
    },

    paidAmout: {
      amount: 0,
      currencyRate: currencyRate,
      currencyName: currencyName,
      bookingStatusFromBackend: bookingStatusFromBackend,
    },
  };

  if (paymentType === "PART") {
    bookingCardData.paidAmout.amount = amount_paid;
  } else {
    bookingCardData.paidAmout.amount = total_fare;
  }

  if (isGlobal === true) {
    bookingCardData.carUrl = vehicleImageLink;
  }

  const carCardBadgeText = {
    CONFIRMED: `${
      status == "future" ? `in ${differenceInDays} days` : "Today"
    }`,
    CANCELLED: "CANCELLED",
    COMPLETED: "COMPLETED",
  };

  return (
    <div className="relative w-full h-full bg-white rounded-[12px] flex flex-col px-10 py-8">
      <BookingCarCardBadge
        status={status}
        text={carCardBadgeText[bookingStatus]}
        bookingStatus={bookingStatus}
      />
      <BookingnfoTopDesktopV2
        carUrl={bookingCardData.carUrl}
        bookingInfo={bookingCardData.bookingInfo}
      />
      <div
        name="borderPart"
        className="h-[1.5px] w-full borderDashed my-8 opacity-30"
      ></div>
      <BookingnfoBottomDesktopV2
        pickupJourneyPoint={bookingCardData.pickupJourneyPoint}
        dropJourneyPoint={bookingCardData.dropJourneyPoint}
        hourlyJourneyPoint={bookingCardData.hourlyJourneyPoint}
        isHourlyRental={isHourlyRental}
        paymentType={paymentType}
        paidAmout={bookingCardData.paidAmout}
        _id={bookingCardData._id}
      />
    </div>
  );
};

export default BookingCardDesktop;
