import React, { useEffect, useState } from "react";
import FreeCancellationBanner from "../components/FreeCancellationBanner";
import PaymentButton from "../components/PaymentButton";
import PaymentOption from "../components/PaymentOption";
import AmountSummary from "../components/AmountSummary";
import { useSelector } from "react-redux";
import { userTypeMap } from "@/utils/searchEngineMap";
import ApplyCouponPanel from "../../ApplyCouponPanelIndia";
import PaymentButtonWallet from "../components/PaymentButtonWallet";

const PaymentCardIndia = ({
  isLoadingWallet,
  isLoading,
  onClickToMakePayment = () => {},
  paymentType,
  amountNeedToPay,
  discount,
  fullPayAmount,
  partPayAmount,
  driverCharge,
  handlePaymentTypeChange = () => {},
  makePaymentForIndiaUsingWalletHandler = () => {},
  inclusionsCharges,
  tax,
  baseFare,
  chooseExtraIndia,
  couponsList = [],
  checkIsWalletBalaceSufficientForBooking
  
}) => {
  const userReducerV2 = useSelector((store) => store.userReducerV2);
  const { userDetails } = userReducerV2 || {};
  const { userType , user_obj_id} = userDetails || {};

  const isTravelAgent = ((userType === userTypeMap.TRAVEL_AGENT)||(userType === userTypeMap.CORPORATE));

 const [walletResponse, setWalletResponse] = useState(null);

  useEffect(() => {
    const fetchWalletBalance = async () => {
      try {
        let walletSufficientBalanceBody={
          totalFare: 0,
          userObjId: user_obj_id,
        }

        const response = await checkIsWalletBalaceSufficientForBooking({walletSufficientBalanceBody});
        setWalletResponse(response);
      } catch (error) {
        console.error("Error checking wallet balance:", error);
        setWalletResponse(null);
      }
    };
    if(isTravelAgent){

      fetchWalletBalance();
    }
  }, []);

  return (
    <div className="sticky top-0 h-fit">
      <FreeCancellationBanner isTravelAgent={isTravelAgent} />
      <div  className="bg-white p-4 rounded-b-[12px]">
        {walletResponse?.success && (
           <div className="relative group">
          <PaymentButtonWallet
            amountNeedToPay={amountNeedToPay}
            isLoading={isLoadingWallet}
            makePaymentForIndiaUsingWalletHandler={
              makePaymentForIndiaUsingWalletHandler
            }
            isTravelAgent={isTravelAgent}
          />
          <span className="absolute hidden group-hover:block bg-gray-800 text-white text-sm font-medium px-3 py-1 rounded-md -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap transition-opacity duration-300">
              Pay by Wallet
            </span>
          </div>
        )}
        <div className="relative group">
        <PaymentButton
          amountNeedToPay={amountNeedToPay}
          isLoading={isLoading}
          onClick={onClickToMakePayment}
          isTravelAgent={isTravelAgent}
        />
          <span className="absolute hidden group-hover:block bg-gray-800 text-white text-sm font-medium px-3 py-1 rounded-md -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap transition-opacity duration-300">
              Pay Now
            </span>
          </div>
        <PaymentOption
          paymentType={paymentType}
          fullPayAmount={fullPayAmount}
          partPayAmount={partPayAmount}
          isTravelAgent={isTravelAgent}
          onChange={handlePaymentTypeChange}
        />
        <AmountSummary
          fullPayAmount={fullPayAmount}
          inclusionsCharges={inclusionsCharges}
          tax={tax}
          discount={discount}
          driverCharge={driverCharge}
          baseFare={baseFare}
          chooseExtraIndia={chooseExtraIndia}
        />
        {/* <ApplyCouponPanel /> */}

        <ApplyCouponPanel couponsList={couponsList} />
      </div>
    </div>
  );
};

export default PaymentCardIndia;
