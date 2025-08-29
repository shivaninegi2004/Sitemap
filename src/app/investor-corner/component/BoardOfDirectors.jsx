import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React from "react";
const boardOfDirectors = [
  {
    srNo: 1,
    name: "Vivek Laroia",
    din: "02534740",
    category: "Executive",
    designation: "Managing Director",
  },
  {
    srNo: 2,
    name: "Hema Bisht",
    din: "02534803",
    category: "Non-Executive",
    designation: "Director",
  },
  {
    srNo: 3,
    name: "Manish Kumar Sharma",
    din: "07541303",
    category: "Executive",
    designation: "Whole Time Director",
  },
  {
    srNo: 4,
    name: "Janardan Prasad Pandey",
    din: "06523687",
    category: "Non-Executive",
    designation: "Independent Director",
  },
  {
    srNo: 5,
    name: "Minakshi Mahajan",
    din: "010307235",
    category: "Non-Executive",
    designation: "Independent Director",
  },
  {
    srNo: 6,
    name: "Akhilesh Agarwal",
    din: "00918838",
    category: "Non-Executive",
    designation: "Independent Director",
  },
  {
    srNo: 7,
    name: "Ashok Vashist",
    din: "-",
    category: "-",
    designation: "Chief Executive Officer",
  },
  {
    srNo: 8,
    name: "Sameep Mittal",
    din: "-",
    category: "-",
    designation: "Chief Financial Officer",
  },
  {
    srNo: 9,
    name: "Shivani Rastogi",
    din: "-",
    category: "-",
    designation: "Company Secretary & Compliance Officer",
  },
];

const auditCommittee = [
  {
    srNo: 1,
    name: "Mr. Janardan Prasad Pandey",
    din: "06523687",
    role: "Chairperson",
    category: "Non-Executive Director",
  },
  {
    srNo: 2,
    name: "Ms. Minakshi Mahajan",
    din: "010307235",
    role: "Member",
    category: "Non-Executive Director",
  },
  {
    srNo: 3,
    name: "Mr. Vivek Laroia",
    din: "02534740",
    role: "Member",
    category: "Executive Director",
  },
];

const nominationCommittee = [
  {
    srNo: 1,
    name: "Mr. Akhilesh Agarwal",
    din: "00918838",
    role: "Chairperson",
    category: "Non-Executive Director",
  },
  {
    srNo: 2,
    name: "Mr. Janardan Prasad Pandey",
    din: "06523687",
    role: "Member",
    category: "Non-Executive Director",
  },
  {
    srNo: 3,
    name: "Ms. Hema Bisht",
    din: "02534803",
    role: "Member",
    category: "Non-Executive Director",
  },
];

const stakeholdersCommittee = [
  {
    srNo: 1,
    name: "Ms. Minakshi Mahajan",
    din: "010307235",
    role: "Chairperson",
    category: "Non-Executive Director",
  },
  {
    srNo: 2,
    name: "Mr. Janardan Prasad Pandey",
    din: "06523687",
    role: "Member",
    category: "Non-Executive Director",
  },
  {
    srNo: 3,
    name: "Mr. Akhilesh Agarwal",
    din: "00918838",
    role: "Member",
    category: "Non-Executive Director",
  },
];

const BoardOfDirectors = () => {
  return (
    <div style={{ padding: "20px" }}>
      <RenderTable
        title="Composition of Board of Directors / KMP"
        data={boardOfDirectors}
        columns={["SR. No.", "Name", "DIN", "Category", "Designation"]}
      />
      <RenderTable
        title="Composition of Audit Committee"
        data={auditCommittee}
        columns={["SR. No.", "Name", "DIN", "Role", "Category"]}
      />
      <RenderTable
        title="Composition of Nomination and Remuneration Committee"
        data={nominationCommittee}
        columns={["SR. No.", "Name", "DIN", "Role", "Category"]}
      />
      <RenderTable
        title="Composition of Stakeholder's Relationship Committee"
        data={stakeholdersCommittee}
        columns={["SR. No.", "Name", "DIN", "Role", "Category"]}
      />
    </div>
  );
};
const RenderTable = ({ title, data, columns }) => (
  <TableContainer
    //  component={Paper}
    style={{ marginBottom: "20px" }}
    className="bg-gray-100 rounded-[12px]"
  >
    <Typography variant="h2" style={{ padding: "10px", fontSize: "20px" }}>
      {title}
    </Typography>
    <Table>
      <TableHead>
        <TableRow>
          {columns.map((col, index) => (
            <TableCell key={index}>{col}</TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map((row, index) => (
          <TableRow key={index}>
            {Object.values(row).map((value, idx) => (
              <TableCell key={idx} className="text-center">
                {value}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);
export default BoardOfDirectors;
