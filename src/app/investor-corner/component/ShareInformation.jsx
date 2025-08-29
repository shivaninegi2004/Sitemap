import React from "react";
import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import Link from "next/link";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { IoEyeOutline } from "react-icons/io5";
import LinkDocument from "./LinkDocument";

const ShareInformation = () => {
  return (
    <div className="flex flex-col">
      <Accordion
        expanded={true}
        sx={{
          "&.MuiAccordion-root": {
            borderRadius: "12px", // Apply border-radius to root element
            // marginBottom: "16px", // Add margin for spacing between accordions
            boxShadow: "none", // Remove all shadows
            border: "none", // Remove borders

            "&.Mui-expanded": {
              borderRadius: "12px", // Keep rounded even when expanded
              // boxShadow: "0 6px 16px rgba(0, 0, 0, 0.15)", // Shadow when expanded (optional)
            },
          },
          "&:before": {
            display: "none", // This removes the underline
          },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <span className="text-[#333] font-medium">
            Investors Complaint Redressal
          </span>
        </AccordionSummary>
        <AccordionDetails>
          {[
            {
              title: "SEBI Circular",
              url: "/Content/SEBI_Complaint_Rederessal.pdf",
            },
          ].map((item, i, arr) => (
            <React.Fragment key={i}>
              <LinkDocument item={item} arr={arr} key={i} />
            </React.Fragment>
          ))}
        </AccordionDetails>
      </Accordion>
    </div>
  );
};

export default ShareInformation;
