import React from "react";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import ReceiptIcon from "@mui/icons-material/Receipt";
import { bookingStatusMap } from "@/utils/searchEngineMap";
import useDownloadRecipt from "@/app/myBookings/MyBookingsV2/hooks/useDownloadRecipt";

const BookingPricing = ({ _id, paymentType, paidAmout }) => {
  const { bookingStatusFromBackend, currencyName, currencyRate, amount } =
    paidAmout || {};

  return (
    <div className="flex flex-col items-end">
      <PaymentTypeTag paymentType={paymentType} />
      <span className="text-[24px] font-semibold">{currencyName}</span>
      <span className="text-[24px] font-semibold">
        {(amount * currencyRate).toFixed(2)}
      </span>
      <sapn className="text-[14px] text-[#979797] font-medium">
        Total Paid Amount
      </sapn>

      <ReciepAndInvoidButnGroup
        _id={_id}
        bookingStatusFromBackend={bookingStatusFromBackend}
      />
    </div>
  );
};

export default BookingPricing;

const PaymentTypeTag = ({ paymentType }) => {
  const tagData = {
    PART: {
      color: "bg-yellow-500",
      text: "Partially Paid",
    },
    FULL: {
      color: "bg-green-600",
      text: "Fully Paid",
    },
  };
  return (
    <div
      className={`${tagData[paymentType]?.color}  px-3 py-1 text-white  rounded-[14px] text-[14px] font-medium`}
    >
      {tagData[paymentType]?.text}
    </div>
  );
};

const ReciepAndInvoidButnGroup = ({ _id, bookingStatusFromBackend }) => {
  const { isLoading, downLoaderReciptHandler } = useDownloadRecipt();
  return (
    <>
      <div className="flex items-center gap-5">
        <button
          onClick={() => {
            downLoaderReciptHandler({ id: _id });
          }}
          disabled={isLoading}
          className="hover:scale-[1.03] outline-none text-[20px] font-semibold text-[#7878FF] flex items-center justify-center border-none whitespace-nowrap gap-1 underline underline-offset-8"
        >
          <ReceiptLongIcon size={40} className="text-[20px] text-[#7878FF]" />
          Receipt{" "}
        </button>
        {bookingStatusFromBackend === bookingStatusMap.COMPLETED && (
          <button
            onClick={() => {}}
            className="hover:scale-[1.03] outline-none text-[20px] font-semibold text-[#7878FF] flex items-center justify-center border-none whitespace-nowrap gap-2 underline underline-offset-8"
          >
            {" "}
            <ReceiptIcon size={40} className="text-[20px] text-[#7878FF]" />
            Invoice{" "}
          </button>
        )}
      </div>
    </>
  );
};
