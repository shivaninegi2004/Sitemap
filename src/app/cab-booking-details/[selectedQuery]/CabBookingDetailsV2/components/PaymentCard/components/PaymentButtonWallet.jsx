import CurrencyConverterRazer from "@/components/currencyConveterComponents/CurrencyConverterRazer";
import { CircularProgress } from "@mui/material";
import React from "react";
import { IoMdWallet } from "react-icons/io";

const PaymentButtonWallet = ({
  isLoading,
  onClick = () => {},
  makePaymentForIndiaUsingWalletHandler = () =>{},
  amountNeedToPay,
  isTravelAgent,
}) => {
  return (
    <>
      <button
        disabled={isLoading}
        className={` rounded-[8px] tracking-[1px] flex text-[24px] font-normal items-center justify-center shadow-[0px_3px_20px_0px_#00000029] bg-[#7c7cff] text-[#ffffff] py-2 w-full mb-3`}
        onClick={makePaymentForIndiaUsingWalletHandler}
      >
        Pay{" "}
        {isLoading && (
          <CircularProgress
            size={28}
            sx={{ marginLeft: 1, marginRight: 1, color: "white" }}
          />
        )}
        <span className="text-[24px] font-extrabold px-1">
          <CurrencyConverterRazer value={amountNeedToPay} />
        </span>{" "}
        {/* Using Wallet */}
        <IoMdWallet />
      </button>
    </>
  );
};

export default PaymentButtonWallet;
