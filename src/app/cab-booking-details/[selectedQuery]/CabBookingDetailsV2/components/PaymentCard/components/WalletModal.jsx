import React, { useRef, useEffect, useState } from 'react';
import { Modal } from '@mui/material';
import { AccountBalanceWallet, CheckCircleOutline, WarningAmber } from '@mui/icons-material';
import encrpytedAxiosInstance from '@/service/encrpytedAxiosInstance';

const WalletModal = ({
  isWalletSuccess,
  setIsWalletSuccess,
  amountNeedToPay,
  currentBalance,
  user_obj_id,
  accessToken,
  order_reference_number,
  debitWalletBalance,
}) => {
  const confirmButtonRef = useRef(null);
  const cancelButtonRef = useRef(null);
  const modalRef = useRef(null);
  const [isConfirmClicked, setIsConfirmClicked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const isBalanceSufficient = Number(currentBalance) >= Number(amountNeedToPay);

  // Auto-focus Confirm button and trap focus


  useEffect(() => {
  
    if (isWalletSuccess && confirmButtonRef.current) {
      confirmButtonRef.current.focus();
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Tab') {
        const focusableElements = [
          cancelButtonRef.current,
          confirmButtonRef.current,
        ].filter(Boolean);
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
      if (e.key === 'Escape') {
        setIsWalletSuccess(false);
      }
    };

    if (isWalletSuccess) {
      modalRef.current?.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      modalRef.current?.removeEventListener('keydown', handleKeyDown);
    };
  }, [isWalletSuccess, setIsWalletSuccess]);

  // Handle Confirm click with loader and animation
  const handleConfirm = async () => {
    if (!isBalanceSufficient) return;

    setIsLoading(true);
    setIsConfirmClicked(true);

     await debitWalletBalance(
      user_obj_id,
      Number(amountNeedToPay).toFixed(2),
      order_reference_number,
      accessToken
    );

    setIsLoading(false);

    // if (result.success) {
    //   setTimeout(() => {
    //     setIsWalletSuccess(false);
    //     setIsConfirmClicked(false);
    //     // navigate('/'); // Uncomment if navigation is needed
    //   }, 500); // Match success-pulse duration
    // } else {
    //   setIsConfirmClicked(false);
    //   // navigate('/error'); // Uncomment if navigation is needed
    // }
  };

  return (
    <Modal
      open={isWalletSuccess}
      onClose={() => setIsWalletSuccess(false)}
      aria-labelledby="wallet-success-modal-title"
      aria-describedby="wallet-success-modal-description"
    >
      <div
        ref={modalRef}
        className="fixed inset-0 flex items-center justify-center p-4 bg-black bg-opacity-70 animate-scale-in"
      >
        <div className="w-full max-w-sm sm:max-w-md bg-white rounded-3xl shadow-2xl ring-1 ring-blue-200/50 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-5 flex flex-col items-center">
            <AccountBalanceWallet className="w-8 h-8 text-white animate-pulse" />
            <h2
              id="wallet-success-modal-title"
              className="mt-2 text-lg sm:text-xl font-bold text-white text-center tracking-tight"
            >
              Confirm Wallet Payment
            </h2>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-5 space-y-4">
            {/* Payment Details */}
            <div className="space-y-2 bg-gray-50 rounded-lg p-3">
              <p className="text-sm sm:text-base text-gray-800 flex items-center gap-2">
                <span className="font-semibold text-gray-900">Booking Amount:</span>
                ₹{Number(amountNeedToPay).toFixed(2)}
              </p>
              <p className="text-sm sm:text-base text-gray-800 flex items-center gap-2">
                <span className="font-semibold text-gray-900">Wallet Balance:</span>
                ₹{Number(currentBalance).toFixed(2)}
                {!isBalanceSufficient && (
                  <WarningAmber className="w-4 h-4 text-red-500 ml-2 animate-pulse" />
                )}
              </p>
            </div>

            {/* Prompt */}
            <p
              id="wallet-success-modal-description"
              className="text-sm text-gray-600 text-center leading-relaxed"
            >
              {isBalanceSufficient
                ? 'Pay securely with your wallet'
                : 'Insufficient balance. Please add funds to proceed.'}
            </p>

            {/* Buttons */}
            <div className="mt-5 flex flex-col sm:flex-row justify-center gap-3">
              <button
                ref={cancelButtonRef}
                className="w-full sm:w-auto px-4 py-2 bg-gray-100 text-gray-700 rounded-lg shadow-md hover:bg-gray-200 focus:ring-4 focus:ring-gray-300 focus:outline-none transition-all duration-200 font-medium"
                onClick={() => setIsWalletSuccess(false)}
              >
                Cancel
              </button>
              <button
                ref={confirmButtonRef}
                className="w-full sm:w-auto px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-lg hover:from-blue-700 hover:to-indigo-700 focus:ring-4 focus:ring-blue-400 focus:outline-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 ring-1 ring-blue-300/50"
                onClick={handleConfirm}
                disabled={!isBalanceSufficient || isLoading}
                aria-busy={isLoading}
                aria-label={isLoading ? 'Processing payment' : 'Confirm payment'}
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-blue-200 rounded-full animate-spin-loader" />
                ) : (
                  <CheckCircleOutline
                    className={`w-4 h-4 ${isConfirmClicked && !isLoading ? 'animate-success-pulse' : ''}`}
                  />
                )}
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default WalletModal;