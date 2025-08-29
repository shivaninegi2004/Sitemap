import React from "react";
import Link from "next/link";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import { IoEyeOutline } from "react-icons/io5";
import { Paper, Table, TableBody, TableCell, TableContainer, TableRow } from "@mui/material";
const Disclose = () => {
     const companyDetails = [
    { key: "CIN", value: "L63090DL2009PLC189594" },
    { key: "Company Name", value: "WISE TRAVEL INDIA LIMITED" },
    { key: "ROC Name", value: "ROC Delhi" },
    { key: "Date of Incorporation", value: "22/04/2009" },
    { key: "Email Id", value: "cs@wti.co.in" },
    {
      key: "Registered Address",
      value:
        "D-21, Corporate Park, 3rd Floor Near Sector-8 Metro Station Sector-21, Dwarka, South West Delhi New Delhi, Delhi, India, 110075",
    },
    { key: "Listed in Stock Exchange(s) (Y/N)", value: "Yes" },
  ];
  return (
    <div>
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
            <h2>Financials</h2>
          </AccordionSummary>
          <AccordionDetails>
            <>
              <div className="mt-3">
                {[
                  {
                    title: "2024-2025",
                    fields: [
                      {
                        subtitle: "Mar 25",
                        url: "/Content/WTIL_Financials_31-03-2025.pdf",
                      },
                      {
                        subtitle: "Sept 24",
                        url: "/Content/3.FR_14112024170801.pdf",
                      },
                    ],
                  },
                ].map((item, i) => (
                  <Accordion
                    key={i}
                    sx={{
                      "&.MuiAccordion-root": {
                        borderRadius: "12px", // Apply border-radius to root element
                        marginBottom: "16px", // Add margin for spacing between accordions
                        borderRadius: "12px", // Rounded corners
                        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)", // Apply a custom shadow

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
                      <h3>{item.title}</h3>{" "}
                    </AccordionSummary>
                    <AccordionDetails>
                      {[...item.fields].map((ele, idx, arr) => {
                        return (
                          <div
                            className="flex flex-col w-full gap-2 items-center"
                            key={idx}
                          >
                            <div className="flex items-center w-full gap-2 justify-between">
                              <h4 className="text-[#7878FF] font-medium">
                                {ele.subtitle}
                              </h4>
                              <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                                <Link
                                  href={ele.url}
                                  className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                                >
                                  <IoEyeOutline size={20} /> View
                                </Link>
                              </p>
                            </div>
                            {idx != arr.length - 1 && (
                              <span className="border border-[#E5E5E5] w-full mb-2"></span>
                            )}
                          </div>
                        );
                      })}
                    </AccordionDetails>
                  </Accordion>
                ))}
              </div>
            </>
            {[
              {
                subtitle: "2023-2024",
                url: "/Content/WTI-Financial-Statement-2024.pdf",
              },
              {
                subtitle: "2022-2023",
                url: "/Content/WTI-Financial-Statement-2023.pdf",
              },
              {
                subtitle: "2021-2022",
                url: "/Content/WTI-Financial-Statement-2022.pdf",
              },
              {
                subtitle: "2020-2021",
                url: "/Content/WTI-Financial-Statement-2021.pdf",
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
        <div className="inline-block border-t -mt-3 w-[96%] mx-auto h-[0.5px] bg-black"></div>
      </div>
      {/*  */}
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
            <h3>Annual reports</h3>
          </AccordionSummary>
          <AccordionDetails>
            {[
              {
                subtitle: "2024-2025",
                url: "/Content/WTI-Annual-Report-2025.pdf",
              },
              {
                subtitle: "2023-2024",
                url: "/Content/WTI-Annual-Report-2024.pdf",
              },
              {
                subtitle: "2022-2023",
                url: "/Content/WTI-Annual-Report-2023.pdf",
              },
              {
                subtitle: "2021-2022",
                url: "/Content/WTI-Annual-Report-2022.pdf",
              },
              {
                subtitle: "2020-2021",
                url: "/Content/WTI-Annual-Repot-2021.pdf",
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
        <div className="inline-block border-t -mt-3 w-[96%] mx-auto h-[0.5px] bg-black"></div>
      </div>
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
            Email address for grievance redressal
          </AccordionSummary>
          <AccordionDetails>
            <div>
              <p className="text-[#7878FF] font-semibold text-[14px]">
                Ms. Shivani Rastogi
              </p>
              <p className="text-[14px] text-[#7878FF] font-semibold">
                Company Secretary & Compliance Officer
              </p>
              <p className="text-[14px] text-[#7878FF] font-semibold">
                Email: cs@wti.co.in
              </p>
              <p className="text-[14px] text-[#7878FF] font-semibold">
                Tel. No.: +91-11-45434542
              </p>
              <br />
              <p className="text-[14px] text-[#7878FF] font-semibold">
                REGISTRAR TO THE ISSUE
              </p>
              <p className="text-[14px] text-[#7878FF] font-semibold">
                Beetal Financial & Computer Services (P) Limited
              </p>
              <p className="text-[14px] text-[#7878FF] font-semibold">
                Mr. Punit Kumar Mittal
              </p>
              <p className="text-[14px] text-[#7878FF] font-semibold">
                Tel. No.: 011-29961281-83/26051061/26051064
              </p>
              <p className="text-[14px] text-[#7878FF] font-semibold">
                Email: beetal@beetalfinancial.com / beetalrta@gmail.com
              </p>
            </div>
          </AccordionDetails>
        </Accordion>
        <div className="inline-block border-t -mt-3 w-[96%] mx-auto h-[0.5px] bg-black"></div>
      </div>
      {/* Company Profile */}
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
            <h4>Company Profile</h4>
          </AccordionSummary>
          <AccordionDetails>
            <Accordion
              sx={{
                "&.MuiAccordion-root": {
                  borderRadius: "12px", // Apply border-radius to root element
                  marginBottom: "16px", // Add margin for spacing between accordions
                  borderRadius: "12px", // Rounded corners
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)", // Apply a custom shadow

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
                Company Information
              </AccordionSummary>
              <AccordionDetails>
                <div>
                  <TableContainer
                    component={Paper}
                    style={{ margin: "20px auto", maxWidth: "800px" }}
                  >
                    <Table>
                      <TableBody>
                        {companyDetails.map((detail, index) => (
                          <TableRow key={index}>
                            <TableCell
                              style={{
                                fontWeight: "bold",
                                width: "40%",
                              }}
                            >
                              {detail.key}
                            </TableCell>
                            <TableCell>{detail.value}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </div>
              </AccordionDetails>
            </Accordion>
            <div className="flex flex-col gap-2 items-center mx-2 ">
              <div className="flex items-center w-full gap-2 justify-between">
                <h4 className="text-[#7878FF] font-medium">
                  Details of Business
                </h4>
                <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                  <Link
                    href={"/"}
                    className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                  >
                    <IoEyeOutline size={20} /> View
                  </Link>
                </p>
              </div>
            </div>
          </AccordionDetails>
        </Accordion>
        <div className="inline-block border-t -mt-3 w-[96%] mx-auto h-[0.5px] bg-black"></div>
      </div>
      {/* Notice of Annual General Meeting */}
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
            aria-controls="panel2-content"
            id="panel2-header"
          >
            <h3>Notice of Annual General Meeting</h3>
          </AccordionSummary>
          <AccordionDetails>
            <div className="flex flex-col gap-2 items-center mx-2 ">
              <div className="flex items-center w-full gap-2 justify-between">
                <h4 className="text-[#7878FF] font-medium">2024-2025</h4>
                <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                  <Link
                    href={"/Content/WTI_AGM_Notice_2025.pdf"}
                    className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                  >
                    <IoEyeOutline size={20} /> View
                  </Link>
                </p>
              </div>
            </div>
          </AccordionDetails>
          <AccordionDetails>
            <div className="flex flex-col gap-2 items-center mx-2 ">
              <div className="flex items-center w-full gap-2 justify-between">
                <h4 className="text-[#7878FF] font-medium">2023-2024</h4>
                <p className="flex items-center gap-4 text-[#7878FF] font-medium hover:text-[#fff] hover:bg-[#7878ff] hover:rounded-[12px]">
                  <Link
                    href={"/Content/WTI_AGM_Notice_2024.pdf"}
                    className="rounded-[12px] shadow-[0_0px_10px_rgba(0,0,0,0.1)] px-3 py-2 flex gap-1 items-center"
                  >
                    <IoEyeOutline size={20} /> View
                  </Link>
                </p>
              </div>
            </div>
          </AccordionDetails>
          
        </Accordion>
        <div className="inline-block border-t -mt-3 w-[96%] mx-auto h-[0.5px] bg-black"></div>
      </div>
    </div>
  );
};

export default Disclose;
