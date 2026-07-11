import React, { useState } from "react";
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Avatar,
} from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import SearchIcon from "@mui/icons-material/Search";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import bitcoin from "./../assets/btc.svg";
import eth from "./../assets/eth.svg";
import ltc from "./../assets/ltc.svg";
import xmr from "./../assets/xmr.svg";
import sol from "./../assets/sol.svg";
import ant from "./../assets/ant.svg";
import fil from "./../assets/fil.svg";
import ave from "./../assets/aave.svg";
import InputAdornment from "@mui/material/InputAdornment";
const rows = [
  {
    currency: "Bitcoin (BTC)",
    image: bitcoin,
    color: "#f7931a",
    price: "$47,071.60",
    pair: "BTC/USD",
    high: "$28,722.76",
    low: "$68,789.63",
    volume: "$888,411,910",
    change: "+1.50%",
    positive: true,
  },
  {
    currency: "Ethereum (ETH)",
    image: eth,
    color: "#627eea",
    price: "$3,813.14",
    pair: "ETH/USDT",
    high: "$4,036.24",
    low: "$3,588.14",
    volume: "$314,520,675",
    change: "-0.42%",
    positive: false,
  },
  {
    currency: "Litecoin (LTC)",
    image: ltc,
    color: "#a1a1aa",
    price: "$149.65",
    pair: "LTC/USDT",
    high: "$412.96",
    low: "$104.33",
    volume: "$314,520,675",
    change: "+0.89%",
    positive: true,
  },
  {
    currency: "Monero (XMR)",
    image: xmr,
    color: "#f26822",
    price: "$17,491.16",
    pair: "XRM/USDT",
    high: "$31,578.35",
    low: "$8691.75",
    volume: "$9,847,327",
    change: "+1.92%",
    positive: true,
  },
  {
    currency: "Solana (SOL)",
    image: sol,
    color: "#14b881",
    price: "$172.93",
    pair: "SOL/USD",
    high: "$178.37",
    low: "$172.3",
    volume: "$40,559,274",
    change: "-2.87%",
    positive: false,
  },
  {
    currency: "Aragon (ANT)",
    image: ant,
    color: "#0ea5a5",
    price: "$13.31",
    pair: "ANT/USD",
    high: "$13.85",
    low: "$12.53",
    volume: "$156,209,195.18",
    change: "+3.96%",
    positive: true,
  },
  {
    currency: "Filecoin (FIL)",
    image: fil,
    color: "#2b8ce6",
    price: "$35.21",
    pair: "FIL/USD",
    high: "$36.41",
    low: "$35.03",
    volume: "$374,618,945.51",
    change: "-0.84%",
    positive: false,
  },
  {
    currency: "Aave (AAVE)",
    image: ave,
    color: "#2b2b6b",
    price: "$275.47",
    pair: "AAVE/USDT",
    high: "$277.11",
    low: "$255.01",
    volume: "$156,209,195.18",
    change: "+8.20%",
    positive: true,
  },
];

const columns = [
  { label: "Currency", align: "left" },
  { label: "Price", align: "left" },
  { label: "Pairs", align: "left" },
  { label: "24 High", align: "left" },
  { label: "24 Low", align: "left" },
  { label: "Market Volume", align: "left" },
  { label: "Volume %", align: "left" },
  { label: "Action", align: "left" },
];

export default function CryptoMarketTable() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const rowsPerPage = 8;

  const filteredRows = rows.filter((row) =>
    row.currency.toLowerCase().includes(search.toLowerCase())
  );

  const pageCount = 2;
  const pagedRows = filteredRows.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  return (
    <Paper className="rounded-1 shadow-sm takreeban-bg">
      <Box className="d-flex justify-content-between align-items-center w-100 mb-2 px-3 pt-3 border-e9ebec-dash pb-2">
        <h6 className="home-sec-2-box-h5">Markets</h6>

        <Button
          variant="contained"
          size="medium"
          startIcon={<FilterListIcon />}
          disableElevation
          sx={{
            textTransform: "none",
            borderRadius: 1,
            bgcolor: "#0ab39c",
            "&:hover": {
              bgcolor: "#099885",
            },
          }}
        >
          Filters
        </Button>
      </Box>

      <TextField
        fullWidth
        size="small"
        placeholder="Search currency..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon
                sx={{
                  color: "#878a99",
                  fontSize: 20,
                }}
              />
            </InputAdornment>
          ),
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 0,
            py: 0.5,
            fontSize: "15px",
          },
        
          "& .MuiInputAdornment-root": {
            marginRight: "4px",
          },
        
          "& .MuiSvgIcon-root": {
            color: "#878a99",
          },
        
          "& input::placeholder": {
            fontSize: "15px",   // <-- yahan bhi typo hai
            color: "#878a99",
            opacity: 1,
          },
        
          "& .MuiOutlinedInput-notchedOutline": {
            border: "none",
          },
        }}
      />

      <TableContainer>
        <Table
          sx={{
            "& .MuiTableCell-root": {
              borderBottom: "none !important",
            },
          }}
        >
          <TableHead>
            <TableRow className="bg-f3f6f9 border-e9ebec">
              {columns.map((col) => (
                <TableCell
                  key={col.label}
                  align={col.align}
                  className="color-878a99"
                  sx={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    py: 1.2,
                  }}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="flex-start"
                    gap={0.3}
                  >
                    {col.label}
                    {col.label !== "Action" && (
                      <ArrowDropDownIcon
                        className="color-878a99"
                        sx={{
                          fontSize: 18,
                        }}
                      />
                    )}
                  </Box>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {pagedRows.map((row) => (
              <TableRow key={row.currency}>
                <TableCell>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.2,
                    }}
                  >
                    <Box
                      component="img"
                      src={row.image}
                      alt={row.currency}
                      sx={{
                        width: 24,
                        height: 24,
                      }}
                    />

                    <Typography
                      className="currency-text"
                      style={{ fontSize: "13.8px", fontWeight: "450" }}
                    >
                      {row.currency}
                    </Typography>
                  </Box>
                </TableCell>

                <TableCell className="revenue-text fs-13">
                  {row.price}
                </TableCell>

                <TableCell
                  className="revenue-text"
                  sx={{
                    fontSize: 13.5,
                  }}
                >
                  {row.pair}
                </TableCell>

                <TableCell className="revenue-text" sx={{ fontSize: 13.5 }}>
                  {row.high}
                </TableCell>

                <TableCell className="revenue-text" sx={{ fontSize: 13.5 }}>
                  {row.low}
                </TableCell>

                <TableCell className="revenue-text" sx={{ fontSize: 13.5 }}>
                  {row.volume}
                </TableCell>

                <TableCell>
                  <Box
                    display="flex"
                    alignItems="center"
                    gap={0.4}
                    sx={{
                      color: row.positive ? "#21b8a2" : "#f06548",
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    {row.positive ? (
                      <TrendingUpIcon sx={{ fontSize: 15 }} />
                    ) : (
                      <TrendingDownIcon sx={{ fontSize: 15 }} />
                    )}
                    {row.change}
                  </Box>
                </TableCell>

                <TableCell>
                  <Button
                    className="aajfajva text-capitalize font-weight-401"
                    sx={{
                      color: "#299ddb",
                      fontSize: "12px",
                      padding: "3px 8px",
                    }}
                  >
                    Trade Now
                  </Button>
                </TableCell>
              </TableRow>
            ))}

            {pagedRows.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={8}
                  align="center"
                  sx={{ py: 4, color: "#94a3b8" }}
                >
                  No matching currencies found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
