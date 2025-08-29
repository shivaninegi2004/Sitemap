import Link from "next/link";
import { IoEyeOutline } from "react-icons/io5";
import React from "react";
import LinkDocument from "./LinkDocument";
const data = [
  {
    title: "Memorandum of Assosication",
    url: "/Content/Incorporation_Documents/MOA.pdf",
  },
  {
    title: "Article of Assosication",
    url: "/Content/Incorporation_Documents/AOA.pdf",
  },
  {
    title: "Certificate of Incorporation",
    url: "/Content/Incorporation_Documents/COI.pdf",
  },
];

const IncorporationDocument = ({ data }) => {
  return (
    <div>
      {data.map((item, i, arr) => {
        return (
            <React.Fragment key={i}>
                 <LinkDocument item={item} key={i} arr={arr} />
            </React.Fragment>
        );
      })}
    </div>
  );
};

export default IncorporationDocument;
