import axiosInstance from "@/service/axiosInstance";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const useGetMyBookings = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [bookingList, setBookingList] = useState([]);
  const [error, setError] = useState(null);

  const { userDetails } = useSelector((store) => store.userReducerV2);

  const getMyBookingHandler = async () => {
    setIsLoading(true);
    const url = `/global/app/v1/chaufferReservation/getFinalReservationAndReceipts/${userDetails.user_obj_id}`;
    try {
      const res = await axiosInstance.get(url);
      const { result } = res.data || {};
      if (res.status === 200) {
        setBookingList(result);
      }
    } catch (error) {
      console.log(error);
      setError(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getMyBookingHandler();
  }, []);

  return {
    isLoading: isLoading,
    myBookingList: bookingList,
    error: error,
  };
};

export default useGetMyBookings;
