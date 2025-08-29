import axiosInstance from "@/service/axiosInstance";
import React, { useState } from "react";
import { useSelector } from "react-redux";

const useDownloadRecipt = () => {
  const [isLoading, setIsLoading] = useState(false);

  const downLoaderReciptHandler = async ({ id }) => {
    let data = {
      objectID: id,
    };
    setIsLoading(true);
    const url = `/global/app/v1/chaufferReservation/printConfirmationChauffeur`;
    try {
      const res = await axiosInstance.post(url, data, {
        responseType: "blob",
      });
      console.log(res, "downLoaderReciptHandler");

      if (res.status === 200) {
        const blob = new Blob([res.data], { type: "application/pdf" }); // Adjust MIME type as needed
        const blobUrl = URL.createObjectURL(blob);
        window.open(blobUrl);
      }
    } catch (e) {
      console.log(e, "e");
    } finally {
      setIsLoading(false);
    }
  };
  return {
    downLoaderReciptHandler: downLoaderReciptHandler,
    isLoading: isLoading,
  };
};

export default useDownloadRecipt;
