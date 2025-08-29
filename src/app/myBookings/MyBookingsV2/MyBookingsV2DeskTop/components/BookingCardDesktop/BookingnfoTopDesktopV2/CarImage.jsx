import React from "react";

const CarImage = ({ carUrl }) => {
  console.log(carUrl, "carUrl");
  return (
    <>
      <div className="w-[40.5%]">
        <img src={carUrl || ""} alt="alt" />
      </div>
    </>
  );
};

export default CarImage;
