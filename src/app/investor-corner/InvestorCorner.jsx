"use client";
import Container from "@/components/Container/Container";
import React, { useState } from "react";
import InvestBanner from "./assets/InvestorCorner.svg";
import { IoEyeOutline } from "react-icons/io5";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Link from "next/link";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { baseUrl } from "@/baseUrl";
import IPO from "./component/IPO";
import Contact from "./component/Contact";
import BoardOfDirectors from "./component/BoardOfDirectors";
import IncorporationDocument from "./component/IncorporationDocument";
import { ID, CG } from "./data";
import Disclose from "./component/Disclose";
import CorporateGoverence from "./component/CorporateGoverence";
import ShareInformation from "./component/ShareInformation";

// import AddIcon from "@mui/icons-material/Add";
// import RemoveIcon from "@mui/icons-material/Remove";

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
      className="w-full"
    >
      {value === index && (
        <Box sx={{ p: 3 }} className=" bg-white rounded-[12px]">
          {children}
        </Box>
      )}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`,
  };
}

const InverstorCorner = () => {
  const [indexValue, setIndexValue] = useState(0);
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const data = [
    {
      title: "Initial Public Offer",
      field: [
        {
          subtitle: "Draft Red Herring Prospectus (DRHP)",
          url: "/Content/WiseTravelIndia-DRHP.pdf",
        },
        {
          subtitle: "Addendum to DRHP",
          url: "/Content/WiseTravelAddendum-29012024Final.pdf",
        },
        {
          subtitle: "Red Herring Prospectus (RHP)",
          url: "/Content/WiseTravelIndia-RHP.pdf",
        },
        {
          subtitle: "Addendum to RHP",
          url: "/Content/WiseTravel-Addendum-to-RHP-09022024-QRcode.pdf",
        },
        {
          subtitle: "Abridged Prospectus",
          url: "/Content/2-Wise-travel-Abridge.pdf",
        },
        {
          subtitle: "Post Issue Advertisement",
          url: "/Content/WTI-BOA.pdf",
        },
      ],
    },
    {
      title: "Policies",
      field: [
        {
          subtitle: "Policy on Preservation of Documents",
          url: "/Content/WTI-Archival-Policy.pdf",
        },
        {
          subtitle: "Code for Board & SMP",
          url: "/Content/WTI-Code-of-Conduct-Policy.pdf",
        },
        {
          subtitle: "Code for Independent Directors",
          url: "/Content/WTI-Independent-Directors.pdf",
        },
        {
          subtitle: "Policy on Materiality",
          url: "/Content/WTI-Materiality-Policy.pdf",
        },
        {
          subtitle: "Whistle Blower Policy",
          url: "/Content/WTI-Whistle-Blower-Policy.pdf",
        },
        {
          subtitle: "Policy on Prevention of Sexual Harassment",
          url: "/Content/POSH-Policy.pdf",
        },
        {
          subtitle: "Policy on Corporate Social Responsibility",
          url: "/Content/WTI-CSR-Policy-2024.pdf",
        },
        {
          subtitle: "Policy on Familiarization Programme",
          url: "/Content/Familarization-Programme.pdf",
        },
        {
          subtitle: "Code of conduct for Insider Trading & Fair Disclosure",
          url: "/Content/WTI-Code-of-Conduct-and-Fair-Disclosure-Insider-Trading-24-Website.pdf",
        },
        {
          subtitle: "Criteria for making payments to NED",
          url: "/Content/WTI-Criteria-for-making-payment-to-NED-Policy-2024-Website-Update.pdf",
        },
        {
          subtitle: "Policy on Material Subsidiary",
          url: "/Content/WTI-Material-Subsidiary-Policy.pdf",
        },
        {
          subtitle: "Policy on Related party transactions",
          url: "/Content/WTI-RPT-Policy-2024-Website-Update.pdf",
        },
        {
          subtitle: "Policy on UPSI",
          url: "/Content/WTI-UPSI-policy-update.pdf",
        },
      ],
    },
    {
      title: "Investor Contacts",
      field: [],
    },
    {
      title: "Shareholder Information",
      field: [],
    },
    {
      title: "Board of Directors and Board Committees",
      field: [],
    },
    {
      title: "Disclosures Under Regulation 46 of the LODR",
      field: [],
    },
    {
      title: "Investor Updates",
      field: [],
    },
    {
      title: "Corporate Governance",
      field: [],
    },
    {
      title: "Incorporation Documents",
      field: [],
    },
  ];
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
  const bgBannerImage = {
    backgroundImage: `url(${InvestBanner.src})`,
  };
  return (
    <div className=" mx-auto bg-[#EDEDF3] w-full">
      <div
        className="relative h-[240px] w-full bg-cover "
        style={bgBannerImage}
      >
        <h1 className="text-center font-bold text-white text-3xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          Investor-Corner
        </h1>
        {/* <img src={InvestBanner.src} alt="" className="h-fit w-full bg-cover" /> */}
      </div>
      <Container>
        <div className="py-[60px]">
          <Box
            sx={{
              display: "flex",
            }}
          >
            <Tabs
              orientation="vertical"
              variant="scrollable"
              className="w-[320px] h-fit p-4 bg-white rounded-[12px]  mr-10 sticky"
              value={value}
              onChange={handleChange}
              aria-label="Vertical tabs example"
              TabIndicatorProps={{
                style: {
                  display: "none", // Hides the default blue line
                },
              }}
            >
              {data.map((item, i, arr) => (
                <Tab
                  // label={item.title}
                  {...a11yProps(i)}
                  key={i}
                  disableRipple
                  label={
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                      }}
                    >
                      <h2 style={{ textAlign: "left", flex: 1 }}>
                        {item.title}
                      </h2>
                      {value === i && (
                        <ArrowRightIcon style={{ color: "#7878FF" }} />
                      )}
                    </div>
                  }
                  sx={{
                    fontSize: "16px",
                    fontWeight: 400,
                    textAlign: "left", // Ensures text alignment for the Tab
                    alignItems: "flex-start", // Aligns the content to the start
                    justifyContent: "flex-end", // Ensures proper alignment horizontally
                    color: value === i ? "#7878FF" : "#5E5E5E",
                    paddingLeft: 0.5, // Optional: Remove padding if needed
                    paddingRight: 0.5,
                    borderBottom:
                      i != arr.length - 1 ? "0.5px solid #E5E5E5" : "",
                    "&.Mui-selected": {
                      color: "#7878FF",
                    },
                    textTransform: "capitalize",
                  }}
                />
              ))}
            </Tabs>
            {/* IPO */}
            <TabPanel value={value} index={0}>
              <IPO data={data[0]?.field} />
            </TabPanel>
            {/* Polices */}
            <TabPanel value={value} index={1}>
              <IPO data={data[1]?.field} />
            </TabPanel>
            {/* contact */}
            <TabPanel value={value} index={2}>
              <Contact />
            </TabPanel>
            {/* Share Information */}
            <TabPanel value={value} index={3}>
              <ShareInformation />
            </TabPanel>
            {/* board of directors */}
            <TabPanel value={value} index={4}>
              <BoardOfDirectors />
            </TabPanel>
            {/* Disclose */}
            <TabPanel value={value} index={5}>
              <Disclose />
            </TabPanel>
            {/* Inverstor Updates */}
            <TabPanel value={value} index={6}>
              <div className="flex flex-col">
                {[
                  {
                    year: "2025-2026",
                    list: [
                      {
                        subtitle: "Investor Presentation",
                        url: "/Content/WTI_Investor Presentation_20-05-2025.pdf",
                      },
                      {
                        subtitle: "Investor Meet Intimation",
                        url: "/Content/WTIL_Concall Call Investor Earning_05-06-2025.pdf",
                      },
                      {
                        subtitle: "Investor Meet Recording",
                        url: `${baseUrl.baseUrl}/global/app/v1/aws/getImage/investorscorner/WTI_Audio_H2FY25.mp3`,
                      },
                      {
                        subtitle: "Investor Meet Transcript",
                        url: "/Content/Investor_Updates/Transcript_05-06-2025.pdf",
                      },
                      {
                        subtitle: "Schedule of Investor meet",
                        url: `/Content/Investor_Updates/Schedule_of_investor_meeting_2-06-2025.pdf`,
                      },
                    ],
                  },
                  {
                    year: "2024-2025",
                    list: [
                      {
                        subtitle: "Investor Presentation",
                        url: "/Content/Investor_Presentation_fy24.pdf",
                      },
                      {
                        subtitle: "Investor Meet Recording",
                        url: "/Content/WTI_Link_Recording_12-06-2024.pdf",
                      },
                      {
                        subtitle: "Transcript",
                        url: "/Content/Transcript.pdf",
                      },
                    ],
                  },
                ].map((item, idx, arr) => (
                  <Accordion
                    key={idx}
                    // expanded={idx!= 0 ? true:false}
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
                      aria-controls={`panel${idx}-header`}
                      id={`panel${idx}-header`}
                    >
                      <h3 className="text-[#333] font-medium">{item.year}</h3>
                    </AccordionSummary>
                    <AccordionDetails>
                      {[...item.list].map((ele, i, arr1) => {
                        return (
                          <div
                            className="flex flex-col w-full gap-2 items-center"
                            key={i}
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
                            {i != arr1.length - 1 && (
                              <span className="border border-[#E5E5E5] w-full mb-2"></span>
                            )}
                          </div>
                        );
                      })}
                    </AccordionDetails>
                  </Accordion>
                ))}
                {/* <Accordion
                  expanded={true}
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
                    <h3 className="text-[#333] font-medium">2025-2026</h3>
                  </AccordionSummary>
                  <AccordionDetails>
                    {[
                      {
                        subtitle: "Investor Presentation",
                        url: "/Content/WTI_Investor Presentation_20-05-2025.pdf",
                      },
                      {
                        subtitle: "Investor Meet Intimation",
                        url: "/Content/WTIL_Concall Call Investor Earning_05-06-2025.pdf",
                      },
                      {
                        subtitle: "Investor Meet Recording",
                        url: `${baseUrl.baseUrl}/global/app/v1/aws/getImage/investorscorner/WTI_Audio_H2FY25.mp3`,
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
                </Accordion> */}
                {/* <Accordion
                  // expanded={true}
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
                    <h3 className="text-[#333] font-medium">2024-25</h3>
                  </AccordionSummary>
                  <AccordionDetails>
                    {[
                      {
                        subtitle: "Investor Presentation",
                        url: "/Content/Investor_Presentation_fy24.pdf",
                      },
                      {
                        subtitle: "Investor Meet Recording",
                        url: "/Content/WTI_Link_Recording_12-06-2024.pdf",
                      },
                      {
                        subtitle: "Transcript",
                        url: "/Content/Transcript.pdf",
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
                </Accordion> */}
              </div>
            </TabPanel>
            {/* corporate Goverence */}
            <TabPanel value={value} index={7}>
              <CorporateGoverence data={CG} />
            </TabPanel>
            {/* Incorporation Documents */}
            <TabPanel value={value} index={8}>
              <IncorporationDocument data={ID} />
            </TabPanel>
          </Box>
        </div>
      </Container>
    </div>
  );
};
export default InverstorCorner;
