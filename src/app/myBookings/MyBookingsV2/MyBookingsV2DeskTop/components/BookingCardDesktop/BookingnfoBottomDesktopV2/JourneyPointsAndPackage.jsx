import React from "react";

const JourneyPointsAndPackage = ({ labelType, place, value }) => {
  console.log(labelType, value);
  return (
    <div className="flex flex-col gap-1">
      <h3 className="text-[#636363] text-[20px] font-semibold">{labelType}</h3>
      <span className="text-[#929292] text-[16px] font-semibold">{place}</span>
      <span className="text-[#929292] text-[16px] font-semibold">{value}</span>
    </div>
  );
};

export default JourneyPointsAndPackage;
