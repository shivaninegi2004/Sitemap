import Link from "next/link";
import React from "react";
import { IoEyeOutline } from "react-icons/io5";
const LinkDocument = ({item, key, arr}) => {
  return (
    <div className="flex flex-col w-full gap-2 items-center" key={key}>
      <div className="flex items-center w-full gap-2 justify-between">
        <h4 className="text-[#7878FF] font-medium">{item.title}</h4>
        <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
          <Link
            href={item.url}
            className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
          >
            <IoEyeOutline size={20} /> View
          </Link>
        </p>
      </div>
      {key != arr.length - 1 && (
        <span className="border border-[#E5E5E5] w-full mb-2"></span>
      )}
    </div>
  );
};

export default LinkDocument;
