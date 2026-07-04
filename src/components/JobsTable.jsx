import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  InputAdornment,
  Table,
  TableContainer,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { wrap } from "framer-motion";

export default function RecommendedJobsTable() {
  const [search, setSearch] = useState("");

  const jobs = [
    {
      position: "Marketing Director",
      company: "Meta4Systems",
      location: "Vinninga, Sweden",
      salary: "$250 - $800",
      experience: "0-5 year",
      type: "Full Time",
    },
    {
      position: "UI/UX designer",
      company: "Zoetic Fashion",
      location: "Cullera, Spain",
      salary: "$400+",
      experience: "0-2 year",
      type: "Part Time",
    },
    {
      position: "Web Designer",
      company: "Force Medicines",
      location: "Ugashik, US",
      salary: "$412 - $241",
      experience: "3+ year",
      type: "Freelancer",
    },
    {
      position: "Full Stack Engineer",
      company: "Syntyce Solutions",
      location: "Zuweihir, UAE",
      salary: "$650 - $900",
      experience: "0-1+ year",
      type: "Full Time",
    },
    {
      position: "Assistant / Store Keeper",
      company: "Moetic Fashion",
      location: "Limestone, US",
      salary: "$340 - $800",
      experience: "0-3 year",
      type: "Internship",
    },
    {
      position: "Project Manager",
      company: "Themesbrand",
      location: "California, US",
      salary: "$400 - $600",
      experience: "3+ year",
      type: "Part Time",
    },
  ];

  const filtered = jobs.filter((item) =>
    Object.values(item).join(" ").toLowerCase().includes(search.toLowerCase())
  );

  const HeaderCell = ({ children }) => (
    <TableCell
      sx={{
        backgroundColor: "var(--primary-272b2d)",
        color: "var(--primary-212529)",
        fontSize: "13px",
        fontWeight: 600,
        fontFamily: "'Poppins', sans-serif",
        border: "1px solid var(--primary-e9ebec)",
        height: "54px",
        px: 2,
        whiteSpace: "nowrap",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
        }}
      >
        <span>{children}</span>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            lineHeight: 0.5,
            opacity: 0.45,
          }}
        >
          <KeyboardArrowUpIcon
            sx={{
              fontSize: 12,
              mb: "-6px",
            }}
          />

          <KeyboardArrowDownIcon
            sx={{
              fontSize: 12,
            }}
          />
        </Box>
      </Box>
    </TableCell>
  );

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        border: "1px solid var(--primary-e9ebec)",
        borderRadius: "6px",
        overflow: "hidden",
        boxShadow: "none",
        backgroundColor: "var(--primary-white)",
      }}
    >
      <Box
        sx={{
          px: 3,
          py: 2.5,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: "18px",
            fontWeight: 500,
            color: "var(--primary-212529)",
            fontFamily: "Poppins, sans-serif",
          }}
        >
          Recommended Jobs
        </Typography>

        <TextField
          size="small"
          placeholder="Search for jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            width: 200,

            "& .MuiOutlinedInput-root": {
              height: 36,
              borderRadius: "4px",
              backgroundColor: "var(--primary-active-deal-btn-bg)",
              color: "var(--primary-878a99)",

              "& fieldset": {
                borderColor: "var(--primary-faj18j-border)",
              },

              "&:hover fieldset": {
                borderColor: "var(--primary-faj18j-border)",
              },

              "&.Mui-focused fieldset": {
                borderColor: "var(--primary-faj18j-border)",
              },
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon
                    sx={{
                      color: "var(--primary-878a99)",
                      fontSize: 16,
                    }}
                  />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

      <TableContainer>
        <Table
          sx={{
            borderCollapse: "collapse",

            "& th": {
              border: "1px solid var(--primary-e9ebec)",
            },

            "& td": {
              border: "1px solid var(--primary-e9ebec)",
            },
          }}
        >
          <TableHead
            sx={{
              width: "100%",
              backgroundColor: "#272b2d",
            }}
          >
            <TableRow
              sx={{
                backgroundColor: "#272b2d",
              }}
            >
              <HeaderCell>Position</HeaderCell>
              <HeaderCell>Company Name</HeaderCell>
              <HeaderCell>Location</HeaderCell>
              <HeaderCell>Salary</HeaderCell>
              <HeaderCell>Experience</HeaderCell>
              <HeaderCell>Job Type</HeaderCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filtered.map((job, index) => (
              <TableRow
                key={index}
                hover
                sx={{
                  backgroundColor: "var(--primary-white)",
                  "&:hover": {
                    backgroundColor: "var(--primary-f3f3f9)",
                  },
                }}
              >
                <TableCell sx={cellStyle}>{job.position}</TableCell>
                <TableCell sx={cellStyle}>{job.company}</TableCell>
                <TableCell sx={cellStyle}>{job.location}</TableCell>
                <TableCell sx={cellStyle}>{job.salary}</TableCell>
                <TableCell sx={cellStyle}>{job.experience}</TableCell>
                <TableCell sx={cellStyle}>{job.type}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Footer */}
      <Box
        sx={{
          px: 3,
          py: 1.8,
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{
            color: "var(--primary-878a99)",
            fontSize: "13px",
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Showing 1 to 6 of 14 results
        </Typography>

        <Box sx={{ display: "flex", gap: "10px" }}>
          <Button sx={pageBtn}>Previous</Button>

          <Button
            sx={{
              ...pageBtn,
              background: "var(--primary-405189)",
              color: "#fff",

              "&:hover": {
                background: "var(--primary-405189)",
              },
            }}
          >
            1
          </Button>

          <Button sx={pageBtn}>2</Button>
          <Button sx={pageBtn}>3</Button>
          <Button sx={pageBtn}>Next</Button>
        </Box>
      </Box>
    </Paper>
  );
}

const cellStyle = {
  fontSize: "13px",
  color: "var(--primary-495057)",
  fontWeight: 400,
  whiteSpace: "nowrap",
  fontFamily: "'Poppins', sans-serif",
  border: "1px solid var(--primary-e9ebec)",
  height: "50px",
  padding: "14px 16px",
};

const pageBtn = {
  minWidth: "42px",
  height: "34px",
  border: "1px solid var(--primary-e9ebec)",
  background: "var(--primary-white)",
  color: "var(--primary-878a99)",
  fontSize: "13px",
  fontWeight: 500,
  textTransform: "none",
  borderRadius: "4px",
  fontFamily: "'Poppins', sans-serif",

  "&:hover": {
    background: "var(--primary-f3f3f9)",
    borderColor: "var(--primary-e9ebec)",
  },
};
