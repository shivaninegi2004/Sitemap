import React from "react";
import Link from "next/link";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import { IoEyeOutline } from "react-icons/io5";
import LinkDocument from "./LinkDocument";

// const data = [
//   {
//     id: 1,
//     title: "Board Meeting",
//     type: 1,
//     level: 1,
//     list: [
//       {
//         id: 1,
//         type: 1,
//         title: "2025-2026",
//         level: 2,
//         list: [
//           {
//             id: 1,
//             title: "20-05-2025",
//             type: 2,
//             level: 3,
//             list: [
//               {
//                 id: 1,
//                 type: 0,
//                 title: "Notice of board meeting",
//                 url: "/Content/Corporate_Governance/Notice_of_Board_Meeting_20-05-2025.pdf",
//               },
//               {
//                 id: 2,
//                 type: 0,
//                 title: "Outcome of board meeting",
//                 url: "/Content/Corporate_Governance/Outcome_of_Board_meeting_20-05-2025.pdf",
//               },
//             ],
//           },
//         ],
//       },
//       {
//         id: 2,
//         type: 1,
//         level: 2,
//         title: "2024-2025",
//         list: [
//           {
//             id: 1,
//             title: "28-05-2024",
//             type: 2,
//             level: 3,
//             list: [
//               {
//                 id: 1,
//                 type: 0,
//                 title: "Notice of board meeting",
//                 url: "/Content/6.WTIBMINTIMATION280524.pdf",
//               },
//               {
//                 id: 2,
//                 type: 0,
//                 title: "Outcome of board meeting",
//                 url: "/Content/WTICAB_28052024181253_bmfinal.pdf",
//               },
//             ],
//           },
//           {
//             id: 2,
//             title: " 29-08-2024 ",
//             type: 2,
//             list: [
//               {
//                 id: 1,
//                 type: 0,
//                 title: "Outcome of board meeting",
//                 url: "/Content/WTICAB_29082024163803_WTIOutcomeofBM290824.pdf",
//               },
//             ],
//           },
//           {
//             id: 3,
//             title: "14-11-2024",
//             type: 2,
//             list: [
//               {
//                 id: 1,
//                 type: 0,
//                 title: "Notice of board meeting",
//                 url: "/Content/Corporate_Governance/Notice_of_Board_Meeting_20-05-2025.pdf",
//               },
//               {
//                 id: 2,
//                 type: 0,
//                 title: "Outcome of board meeting",
//                 url: "/Content/WTICAB_14112024171701_frr.pdf",
//               },
//             ],
//           },
//           {
//             id: 4,
//             title: "15-01-2025",
//             type: 2,
//             list: [
//               {
//                 id: 1,
//                 type: 0,
//                 title: "Notice of board meeting",
//                 url: "/Content/7.WTI_BM_Intimation_14112024.pdf",
//               },
//               {
//                 id: 2,
//                 type: 0,
//                 title: "Outcome of board meeting",
//                 url: "/Content/5.WTIIPO_15012025143249_WTIBMOUTCOME15012025.pdf",
//               },
//             ],
//           },
//         ],
//       },
//     ],
//   },
//   {
//     id: 2,
//     title: "Stock Exchange Announcement",
//     type: 1,
//     level: 1,
//     list: [
//       {
//         id: 1,
//         title: "Statement of Deviation or Variation",
//         type: 2,
//         level: 2,
//         list: [
//           {
//             id: 1,
//             type: 0,
//             title: "Mar 25",
//             url: "/Content/Corporate_Governance/Closure_of_trading_window_27-03-25.pdf",
//           },
//         ],
//       },
//       {
//         title: "Shareholding Pattern",
//         type: 2,
//         level: 2,
//         id: 2,
//         list: [
//           {
//             id: 1,
//             type: 0,
//             title: "FY 23-24",
//             url: "/Content/SHP_31-03-2024.pdf",
//           },
//         ],
//       },
//       {
//         id: 3,
//         title: "Closure of Trading Window",
//         type: 1,
//         list: [
//           {
//             id: 1,
//             type: 2,
//             title: "FY 24-25",
//             list: [
//               {
//                 id: 1,
//                 type: 0,
//                 title: "Mar 25",
//                 url: "/Content/Corporate_Governance/Closure_of_trading_window_27-03-25.pdf",
//               },
//               {
//                 id: 2,
//                 type: 0,
//                 title: "Closure of Trading Window",
//                 url: "/Content/WTICAB_WTICLOSUREOFTRADINGWINDOW.pdf",
//               },
//             ],
//           },
//           {
//             id: 2,
//             type: 2,
//             title: "FY 23-24",
//             list: [
//               {
//                 id: 1,
//                 type: 0,
//                 title: "Closure of Trading Window",
//                 url: "/Content/Wti_closure_of_trading_window.pdf",
//               },
//             ],
//           },
//         ],
//       },
//     ],
//   },
//   //   {
//   //     id: 2,
//   //     title: "General Meeting",
//   //     type: 2,
//   //     list: [
//   //       {
//   //         id: 1,
//   //         title: "Notice of AGM",
//   //         url: "/Content/WTI_AGM_Notice_2024.pdf",
//   //       },
//   //       {
//   //         id: 2,
//   //         title: "Proceedings of AGM",
//   //         url: "/Content/WTICAB_WTIPROCEEDINGSOFAGM_organized.pdf",
//   //       },
//   //       {
//   //         id: 3,
//   //         title: "Scrutinizers Report",
//   //         url: "/Content/WTISCRUTINIZERREPORT2024.pdf",
//   //       },
//   //       {
//   //         id: 4,
//   //         title: "Voting Result",
//   //         url: "/Content/WTICAB_Voting_Result.pdf",
//   //       },
//   //       {
//   //         id: 5,
//   //         title: "Draft MGT-7",
//   //         url: "/Content/Form_MGT.pdf",
//   //       },
//   //     ],
//   //   },
// ];

const CorporateGoverence = ({data}) => {
  return (
    <div className="">
      {/* General meeting */}
      <div className="flex flex-col">
        <Accordion
          sx={{
            "&.MuiAccordion-root": {
              borderRadius: "12px", // Apply border-radius to root element
              marginBottom: "16px", // Add margin for spacing between accordions
              borderRadius: "none", // Rounded corners
              boxShadow: "none", // Apply a custom shadow
              "&.Mui-expanded": {
                borderRadius: "12px", // Keep rounded even when expanded
                boxShadow: "none", // Shadow when expanded (optional)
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
            <h2 className="text-[#7878FF] font-bold">General Meeting</h2>
          </AccordionSummary>
          <AccordionDetails>
            {/* FY 23-24 */}
            <Accordion
              sx={{
                "&.MuiAccordion-root": {
                  borderRadius: "12px", // Apply border-radius to root element
                  marginBottom: "16px", // Add margin for spacing between accordions
                  borderRadius: "12px", // Rounded corners
                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)", // Apply a custom shadow
                  "&.Mui-expanded": {
                    borderRadius: "12px", // Keep rounded even when expanded
                    boxShadow: "0 6px 16px rgba(0, 0, 0, 0.15)", // Shadow when expanded (optional)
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
                <h3>FY 23-24</h3>
              </AccordionSummary>
              <AccordionDetails>
                {[
                  {
                    subtitle: "Notice of AGM",
                    url: "/Content/WTI_AGM_Notice_2024.pdf",
                  },
                  {
                    subtitle: "Proceedings of AGM",
                    url: "/Content/WTICAB_WTIPROCEEDINGSOFAGM_organized.pdf",
                  },
                  {
                    subtitle: "Scrutinizers Report",
                    url: "/Content/WTISCRUTINIZERREPORT2024.pdf",
                  },
                  {
                    subtitle: "Voting Result",
                    url: "/Content/WTICAB_Voting_Result.pdf",
                  },
                  {
                    subtitle: "Draft MGT-7",
                    url: "/Content/Form_MGT.pdf",
                  },
                ].map((item, i, arr) => {
                  return (
                    <div
                      className="flex flex-col w-full gap-2 items-center"
                      key={i}
                    >
                      <div className="flex items-center w-full gap-2 justify-between">
                        <h4 className="text-[#7878FF] font-medium">
                          {item.subtitle}
                        </h4>
                        <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                          <Link
                            href={item.url}
                            className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                          >
                            <IoEyeOutline size={20} /> View
                          </Link>
                        </p>
                      </div>
                      {i != arr.length - 1 && (
                        <span className="border border-[#E5E5E5] w-full mb-2"></span>
                      )}
                    </div>
                  );
                })}
              </AccordionDetails>
            </Accordion>
            {/* MGT 7 */}
            <div className="flex items-center w-full gap-2 justify-between">
              <h4 className="text-[#7878FF] font-medium">MGT 7</h4>
              <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                <Link
                  href={"/Content/4.Form_MGT_7_Wise travel India Limited.pdf"}
                  className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                >
                  <IoEyeOutline size={20} /> View
                </Link>
              </p>
            </div>
          </AccordionDetails>
        </Accordion>
        <div className="inline-block border-t -mt-3 w-[96%] mx-auto h-[0.5px] bg-black"></div>
      </div>
      {/* Board Meeting */}
      <div className="flex flex-col">
        {data.map((item, i, arr) => {
          return (
            <React.Fragment key={i}>
              <ListData data={item} key={i} arr={arr} />
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

const ListData = ({ data, key, arr }) => {
  return (
    <>
      <React.Fragment key={key}>
        <Accordion
          key={key}
          sx={{
            "&.MuiAccordion-root": {
              borderRadius: "12px", // Apply border-radius to root element
              marginBottom: "16px", // Add margin for spacing between accordions
              borderRadius: "none", // Rounded corners
              boxShadow: "none", // Apply a custom shadow

              "&.Mui-expanded": {
                borderRadius: "12px", // Keep rounded even when expanded
                boxShadow: "0 6px 16px rgba(0, 0, 0, 0.15)", // Shadow when expanded (optional)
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
            <h3
              className={`  text-[#7878FF] font-bold`}
            >
              {data.title}
            </h3>
          </AccordionSummary>
          <AccordionDetails>
            {data.type == 1 && (
              <>
                {data?.list.map((item, i) => {
                  return (
                    <React.Fragment key={i}>
                      <ListData data={item} key={i} arr={arr} />
                    </React.Fragment>
                  );
                })}
              </>
            )}
            {data.type == 2 && (
              <>
                {data.list.map((item, i, arr) => {
                  return (
                    <React.Fragment key={i}>
                      <LinkDocument item={item} key={i} arr={arr} />
                    </React.Fragment>
                  );
                })}
              </>
            )}
            {data.type == 0 && <></>}
          </AccordionDetails>
        </Accordion>
        {key != arr.length - 1 && (
          <div className="inline-block border-t -mt-3 w-[96%] mx-auto h-[0.5px] bg-black"></div>
        )}
      </React.Fragment>
    </>
  );
};

export default CorporateGoverence;
