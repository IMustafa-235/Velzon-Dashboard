import React, { useContext, useState } from "react";
import { LayoutChangeContext } from "../context/LayoutChange";
import Topbar from "../components/Topbar";
import {
  MdKeyboardArrowDown,
  MdOutlineTrendingUp,
  MdTrendingDown,
} from "react-icons/md";
import Myportfoliachart from "../components/MyPortfolioChart";
import bitcoin from "./../assets/btc.svg";
import eth from "./../assets/eth.svg";
import ltc from "./../assets/ltc.svg";
import dash from "./../assets/dash.svg";
import {
  RiArrowDownCircleFill,
  RiArrowDownSFill,
  RiArrowUpCircleFill,
  RiArrowUpSFill,
  RiMoneyDollarCircleFill,
} from "react-icons/ri";
import { FiArrowDownCircle, FiArrowUpCircle, FiSend } from "react-icons/fi";
import { CountUp } from "use-count-up";
import MarketGraph from "../components/MarketGraphChart";
import CryptoCard from "../components/CryptoCard";
import binance from "./../assets/bnb.svg";
import tether from "./../assets/tether.svg";
import neo from "./../assets/neo.svg";
import doge from "./../assets/doge.svg";
import ave from "./../assets/aave.svg";
import chatimg1 from "./../assets/chatimg_1.jpg";
import chatimg2 from "./../assets/chatimg_2.jpg";
import chatimg3 from "./../assets/gh_1.jpg";
import chatimg4 from "./../assets/pp_3.jpg";
import { Link } from "react-router-dom";

const Crypto = () => {
  const { layout } = useContext(LayoutChangeContext);
  const [buy, setBuy] = useState(true);
  const [sell, setSell] = useState(false);
  const [coin, setCoin] = useState("BTC");
  const [wallet, setWallet] = useState("PayPal");
  const data_no_1 = [
    {
      id: 1,
      img: bitcoin,
      name: "Bitcoin",
      item_bg: "#405189",
      item: "BTC",
      item_point: "BTC 0.00584875",
      item_amount: "$19,405.12",
    },
    {
      id: 2,
      img: eth,
      name: "Ethereum",
      item_bg: "#299cdb",
      item: "ETH",
      item_point: "ETH 2.25842108",
      item_amount: "$40552.18",
    },
    {
      id: 3,
      img: ltc,
      name: "Litecoin",
      item_bg: "#f7b84b",
      item: "LTC",
      item_point: "LTC 10.58963217",
      item_amount: "$15824.58",
    },
    {
      id: 4,
      img: dash,
      name: "Dash",
      item_bg: "#0ab39c",
      item: "DASH",
      item_point: "DASH 204.28565885",
      item_amount: "$30635.84",
    },
  ];
  const data_no_2 = [
    {
      id: 1,
      icon: <RiMoneyDollarCircleFill color="#405189" size={23} />,
      text: "TOTAL INVESTED",
      amount: "$2,390.68",
      arrow: <RiArrowUpSFill size={13} />,
      percentage: "6.24 %",
    },
    {
      id: 2,
      icon: <RiArrowUpCircleFill color="#405189" size={23} />,
      text: "TOTAL CHANGE",
      amount: "$19,523.25",
      arrow: <RiArrowUpSFill size={13} />,
      percentage: "3.67 %",
    },
    {
      id: 3,
      icon: <RiArrowDownCircleFill color="#405189" size={23} />,
      text: "DAY CHANGE",
      amount: "$14,799.44",
      arrow: <RiArrowDownSFill size={13} />,
      percentage: "4.80 %",
    },
  ];
  const my_curruncies_data = [
    {
      id: 1,
      img: bitcoin,
      name: "Bitcoin",
      price: "$48,568.025",
      trending_arrow: <MdOutlineTrendingUp size={13} color="#0ab3b4" />,
      trending_value: "5.26",
      total_balance: "$53,914.025",
      total_coin: "1.25634801",
    },
    {
      id: 2,
      img: ltc,
      name: "Litecoin",
      price: "$87,142.027",
      trending_arrow: <MdTrendingDown size={13} color="#f06548" />,
      trending_value: "3.07",
      total_balance: "$75,854.127",
      total_coin: "2.85472161",
    },
    {
      id: 3,
      img: eth,
      name: "Ethereum",
      price: "$33,847.961",
      trending_arrow: <MdOutlineTrendingUp size={13} color="#0ab3b4" />,
      trending_value: "7.13",
      total_balance: "$44,152.185",
      total_coin: "1.45612347",
    },
    {
      id: 4,
      img: binance,
      name: "Binance",
      price: "$73,654.421",
      trending_arrow: <MdOutlineTrendingUp size={13} color="#0ab3b4" />,
      trending_value: "0.97",
      total_balance: "$48,367.125",
      total_coin: "0.35734601",
    },
    {
      id: 5,
      img: tether,
      name: "Tether",
      price: "$66,742.077",
      trending_arrow: <MdTrendingDown size={13} color="#f06548" />,
      trending_value: "1.08",
      total_balance: "$53,487.083",
      total_coin: "3.62912570",
    },
    {
      id: 6,
      img: dash,
      name: "Dash",
      price: "$34,736.209",
      trending_arrow: <MdOutlineTrendingUp size={13} color="#0ab3b4" />,
      trending_value: "4.52",
      total_balance: "$15,203.347",
      total_coin: "1.85412740",
    },
    {
      id: 7,
      img: neo,
      name: "Neo",
      price: "$56,357.313",
      trending_arrow: <MdTrendingDown size={13} color="#f06548" />,
      trending_value: "2.87",
      total_balance: "$61,843.173",
      total_coin: "1.87732061",
    },
    {
      id: 8,
      img: doge,
      name: "Dogecoin",
      price: "$62,357.649",
      trending_arrow: <MdOutlineTrendingUp size={13} color="#0ab3b4" />,
      trending_value: "3.45",
      total_balance: "$54,843.173",
      total_coin: "0.95632087",
    },
  ];

  const recent_activiy_data_no_1 = [
    {
      id: 1,
      icon: <FiArrowDownCircle size={18} color="#0ab39c" />,
      name: "Bought Bitcoin",
      fah: "Visa Debit Card ***6",
      fah_bg: "#0ab39c",
      type: "+0.04025745 BTC",
      usd: "+878.52 USD",
    },
    {
      id: 2,
      icon: <FiSend size={18} color="#f7b84b" />,
      name: "Sent Ethereum",
      fah: "Sofia Cunha",
      fah_bg: "#f7b84b",
      type: "-0.09025182 ETH",
      usd: "-659.35 USD",
    },
  ];
  const recent_activiy_data_no_2 = [
    {
      id: 1,
      icon: <FiArrowUpCircle size={18} color="#f06548" />,
      name: "Sell Dash",
      fah: "www.cryptomarket.com",
      fah_bg: "#f06548 ",
      type: "-98.6025422 DASH",
      usd: "-1508.98 USD",
    },
    {
      id: 2,
      icon: <FiArrowUpCircle size={18} color="#f06548" />,
      name: "Sell Dogecoin",
      fah: "www.coinmarket.com",
      fah_bg: "#f06548 ",
      type: "-1058.08025142 DOGE",
      usd: "-89.36 USD",
    },
    {
      id: 3,
      icon: <FiArrowDownCircle size={18} color="#0ab39c" />,
      name: "Bought Litecoin",
      fah: "Payment via Wallet",
      fah_bg: "#f7b84b",
      type: "+0.07225912 LTC",
      usd: "+759.45 USD",
    },
  ];
  const recent_activiy_data_no_3 = [
    {
      id: 1,
      icon: <FiSend size={18} color="#f7b84b" />,
      name: "Sent Ethereum",
      fah: "Sofia Cunha",
      fah_bg: "#f7b84b",
      type: "-0.09025182 ETH",
      usd: "-659.35 USD",
    },
    {
      id: 2,
      icon: <FiArrowDownCircle size={18} color="#0ab39c" />,
      name: "Bought Bitcoin",
      fah: "Visa Debit Card ***6",
      fah_bg: "#0ab39c",
      type: "+0.04025745 BTC",
      usd: "+878.52 USD",
    },
  ];
  const top_performers_data = [
    {
      id: 1,
      name: "Bitcoin",
      img: bitcoin,
      billions: "$18.7 Billions",
      number: "$12,863.08",
      percentage: "+$67.21 (+4.33%)",
    },
    {
      id: 2,
      name: "Ethereum",
      img: eth,
      billions: "$27.4 Billions",
      number: "$08,256.04",
      percentage: "+$51.19(+5.64%)",
    },
    {
      id: 3,
      name: "Avalanche",
      img: ave,
      billions: "$12.9 Billions",
      number: "$11,896.13",
      percentage: "-$59.01(-4.08%)",
    },
    {
      id: 4,
      name: "Dogecoin",
      img: doge,
      billions: "$09.5 Billions",
      number: "$15,999.06",
      percentage: "+$74.05(+3.12%)",
    },
    {
      id: 5,
      name: "Binance",
      img: binance,
      billions: "$14.2 Billions",
      number: "$13,786.18",
      percentage: "-$61.05(-9.22%)",
    },
    {
      id: 6,
      name: "Litecoin",
      img: ltc,
      billions: "$09.5 Billions",
      number: "$10,604.27",
      percentage: "+$76.12(+4.92%)",
    },
  ];

  const new_feed_data = [
    {
      id: 1,
      img: chatimg1,
      text: "One stop shop destination on all the latest news in crypto currencies",
      date: "Dec 12, 2021",
      time: "09:22 AM",
    },
    {
      id: 2,
      img: chatimg2,
      text: "Coin Journal is dedicated to delivering stories on the latest crypto",
      date: "Dec 03, 2021",
      time: "12:09 PM",
    },
    {
      id: 3,
      img: chatimg3,
      text: "The bitcoin-holding U.S. senator is trying to “fully integrate” crypto",
      date: "Nov 22, 2021",
      time: "11:47 AM",
    },
    {
      id: 4,
      img: chatimg4,
      text: "Cryptocurrency price like Bitcoin, Dash, Dogecoin, Ripple and Litecoin",
      date: "Nov 18, 2021 ",
      time: "06:13 PM",
    },
  ];

  return (
    <div className="analytics-main-bg">
      <div className={`${layout === "horizontal" ? "container" : ""}`}>
        <Topbar heading={"Crypto"} last={"Crypto"} />
        <div className="p-4">
          <div className="d-flex gap-4 njvahfua8fja">
            <div className="shadow-sm rounded-1 takreeban-bg p-3 uiotakjv">
              <div className="d-flex align-items-center justify-content-between">
                <h6 className="mb-0 home-sec-2-box-h5">My Portfolio</h6>
                <button
                  className="py-1 px-2 rounded-1 border-0 parogress border-0"
                  style={{ fontSize: "12px" }}
                >
                  BTC <MdKeyboardArrowDown />
                </button>
              </div>
              <div className="d-flex justify-content-center py-4">
                <Myportfoliachart />
              </div>
              <div className="d-flex flex-column">
                {data_no_1.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="d-flex align-items-start justify-content-between py-2 px-1 border-e9ebec"
                    >
                      <div className="d-flex align-items-start gap-1">
                        <div className="rounded-circle p-1 bg-f3f6f9 d-flex align-items-center justify-content-center">
                          <img src={item.img} width={25} alt="" />
                        </div>
                        <div className="d-flex flex-column justify-content-center gap-1">
                          <p
                            className="mb-0 home-sec-2-box-h5 font-weight-401"
                            style={{ fontSize: "13.5px" }}
                          >
                            {item.name}
                          </p>
                          <p className="mb-0 d-flex align-items-center gap-1">
                            <p
                              className="mb-0 p-1 rounded-circle"
                              style={{ background: item.item_bg }}
                            ></p>
                            <span className="fs-13 color-878a99">
                              {item.item}
                            </span>
                          </p>
                        </div>
                      </div>
                      <div className="d-flex flex-column justify-content-center gap-1">
                        <p className="mb-0 home-sec-2-box-h5 fs-13 font-weight-401">
                          {item.item_point}
                        </p>
                        <p
                          className="mb-0 align-self-end"
                          style={{ fontSize: "12.5px", color: "#0ab39c" }}
                        >
                          {item.item_amount}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="d-flex flex-column gap-5 nvjayujgk258">
              <div className="d-flex flex-wrap gap-4">
                {data_no_2.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="shadow-sm rounded-1 d-flex align-items-end justify-content-between takreeban-bg p-3 uiat81jr"
                    >
                      <div className="d-flex align-items-center gap-3">
                        <div
                          className="rounded-circle d-flex align-items-center justify-content-center bg-f3f6f9"
                          style={{ padding: "12px" }}
                        >
                          {item.icon}
                        </div>
                        <div className="d-flex flex-column justify-content-center">
                          <p
                            className="mb-0 fw-semibold color-878a99"
                            style={{ fontSize: "12px" }}
                          >
                            {item.text}
                          </p>
                          <p
                            className="mb-0 home-sec-2-box-h5 font-weight-401"
                            style={{ fontSize: "19.5px" }}
                          >
                            {item.amount.startsWith("$") && "$"}
                            {item.amount.startsWith("Rs") && "Rs. "}

                            <CountUp
                              isCounting
                              end={parseFloat(
                                item.amount.replace(/[^0-9.]/g, "")
                              )}
                              duration={2.5}
                              formatter={(value) =>
                                Number(value).toLocaleString("en-US", {
                                  minimumFractionDigits: 0,
                                  maximumFractionDigits: 2,
                                })
                              }
                            />

                            {item.amount.includes("%") && "%"}
                            {item.amount.includes("k") && "k"}
                            {item.amount.includes("K") && "K"}
                            {item.amount.includes("M") && "M"}
                            {item.amount.includes("+") && "+"}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`d-flex align-items-center justify-content-center gap-1 rounded-1 px-1  fw-semibold ${
                          item.id === 3 ? "stuck-status" : "dealwon-status"
                        }`}
                      >
                        {item.arrow}
                        <p className="mb-0" style={{ fontSize: "9.5px" }}>
                          {item.percentage}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="shadow-sm rounded-1 takreeban-bg">
                <div className="d-flex align-items-center justify-content-between p-3">
                  <h6 className="mb-0 home-sec-2-box-h5">Market Graph</h6>
                  <div className="d-flex gap-1">
                    <p className="chart-top-boxes rounded-1">1H</p>
                    <p className="chart-top-boxes rounded-1">7D</p>
                    <p className="chart-top-boxes rounded-1">1M</p>
                    <p className="chart-top-boxes rounded-1">IY</p>
                    <p className="chart-top-boxes-last rounded-1">ALL</p>
                  </div>
                </div>
                <div className="d-flex align-items-center flex-wrap i0-ravjk chart-second-div justify-content-between pe-4">
                  <div className="d-flex p-4 justify-content-between">
                    <div className="d-flex flex-column flex-md-row gap-4">
                      <h5 className="mb-0 home-sec-2-box-h5">0.014756</h5>
                      <p className="d-flex align-items-center gap-2 mb-0 font-weight-401">
                        <span className="fs-13 color-878a99">$75.69</span>
                        <span style={{ fontSize: "11px", color: "#0ab39c" }}>
                          +1.99%
                        </span>
                      </p>
                      <p className="d-flex align-items-center gap-2 mb-0 font-weight-401">
                        <span className="fs-13 color-878a99">High</span>
                        <span
                          style={{ fontSize: "11px" }}
                          className="black-d6d6d6"
                        >
                          0.014578
                        </span>
                      </p>
                      <p className="d-flex align-items-center gap-2 mb-0 font-weight-401">
                        <span className="fs-13 color-878a99">Low</span>
                        <span
                          style={{ fontSize: "11px" }}
                          className="black-d6d6d6"
                        >
                          0.0175489
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="d-flex flex-column flex-md-row gap-4 gap-md-5">
                    <div className="d-flex flex-column align-items-end gap-1">
                      <p className="mb-0 fs-13 color-878a99 font-weight-401">
                        Total Balance
                      </p>
                      <p className="mb-0 font-weight-401">$72.8k</p>
                    </div>
                    <div className="d-flex flex-column align-items-end gap-1">
                      <p className="mb-0 fs-13 color-878a99 font-weight-401">
                        Profit
                      </p>
                      <p
                        className="mb-0 font-weight-401"
                        style={{ color: "#0ab39c" }}
                      >
                        +$49.7k
                      </p>
                    </div>
                    <div className="d-flex flex-column align-items-end gap-1">
                      <p className="mb-0 fs-13 color-878a99 font-weight-401">
                        Loss
                      </p>
                      <p
                        className="mb-0 font-weight-401"
                        style={{ color: "#f06553" }}
                      >
                        -$23.1k
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <MarketGraph />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pb-4 px-4">
          <div className="d-flex gap-4">
            <CryptoCard />
          </div>
        </div>
        <div className="d-flex flex-wrap gap-4 px-4">
          <div className="my_currencies pt-3 takreeban-bg shadow-sm rounded-1">
            <div className="d-flex align-items-center justify-content-between border-e9ebec px-3 pb-3">
              <h6 className="mb-0 source-chart-h6">My Currencies</h6>
              <div className="d-flex gap-2">
                <p className="chart-top-boxes-last rounded-1">24H</p>
                <p className="chart-top-boxes-last rounded-1 d-flex align-items-center gap-1">
                  Get Repoert <MdKeyboardArrowDown />
                </p>
              </div>
            </div>
            <div className="overflow-x-auto products_scrollbar">
              <table className="table deal-status-table align-middle">
                <thead>
                  <tr>
                    <th>Coin Name</th>
                    <th className="text-nowrap">Price</th>
                    <th className="text-nowrap">24h Change</th>
                    <th className="text-nowrap">Total Balance</th>
                    <th className="text-nowrap">Total Coin</th>
                    <th className="text-nowrap">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {my_curruncies_data.map((item) => {
                    return (
                      <tr key={item.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <img src={item.img} width={25} />
                            <p className="mb-0 home-sec-2-box-h5 font-weight-401 fs-13">
                              {item.name}
                            </p>
                          </div>
                        </td>
                        <td
                          className="revenue-text"
                          style={{ fontSize: "13.5px" }}
                        >
                          {item.price}
                        </td>
                        <td>
                          <div
                            className="d-flex align-items-center gap-2 font-weight-401"
                            style={{ fontSize: "13px" }}
                          >
                            {item.trending_arrow}
                            <span
                              style={{
                                color:
                                  item.name === "Litecoin" ||
                                  item.name === "Tether" ||
                                  item.name === "Neo"
                                    ? "#f06548"
                                    : "#0ab39c",
                              }}
                            >
                              {item.trending_value}
                            </span>
                          </div>
                        </td>
                        <td className="fs-13 home-sec-2-box-h5">
                          {item.total_balance}
                        </td>
                        <td className="fs-13 home-sec-2-box-h5">
                          {item.total_coin}
                        </td>
                        <td>
                          <Link
                            to="/crypto-buy-sell"
                            className="text-decoration-none"
                          >
                            <button className="chart-top-boxes rounded-1 border-0">
                              Trade
                            </button>
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <div className="trading_box py-2 rounded-1 shadow-sm takreeban-bg">
            <div className="d-flex justify-content-between align-items-center pt-1 px-3">
              <h6 className="home-sec-2-box-h5 mb-0">Trading</h6>
              <div className="d-flex">
                <p
                  className={`px-3 pb-2 pt-1 mb-0 fs-13 font-weight-401 ${
                    buy ? "autyat97" : ""
                  }`}
                  onClick={() => {
                    setBuy(true);
                    setSell(false);
                  }}
                  style={{ color: "#405189", cursor: "pointer" }}
                >
                  Buy
                </p>
                <p
                  className={`px-3 pb-2 pt-1 mb-0 fs-13 font-weight-401 ${
                    sell ? "autyat97" : ""
                  }`}
                  onClick={() => {
                    setBuy(false);
                    setSell(true);
                  }}
                  style={{ color: "#405189", cursor: "pointer" }}
                >
                  Sell
                </p>
              </div>
            </div>
            <div
              className="d-flex align-items-center justify-content-between introcall-status px-3"
              style={{ padding: "14px 0px" }}
            >
              <p
                className="mb-0 fs-13 font-weight-401"
                style={{ color: "#f26548" }}
              >
                Buy Coin
              </p>
              <p className="d-flex align-items-center mb-0 fs-13 font-weight-401">
                <span style={{ color: "#f7b84b" }}>USD Balance : </span>
                <span className="ms-1 revenue-text">$12,426.07</span>
              </p>
            </div>
            <div className="d-flex gap-4 px-3 mt-3">
              <div className="d-flex flex-column justify-content-center gap-2 w-100">
                <p className="mb-0 fs-13 font-weight-401 revenue-text ">
                  Currency :
                </p>
                <select
                  value={coin}
                  onChange={(e) => setCoin(e.target.value)}
                  className="form-select yrugnvafj rounded-1 py-2 takreeban-bg black-d6d6d6 revenue-text"
                >
                  <option value="BTC">BTC</option>
                  <option value="ETH">ETH</option>
                  <option value="LTC">LTC</option>
                </select>
              </div>
              <div className="d-flex flex-column justify-content-center gap-2 w-100">
                <p
                  className={`mb-0 fs-13 font-weight-401 revenue-text text-nowrap ${
                    buy ? "d-block" : "d-none"
                  }`}
                >
                  Payment Method :
                </p>
                <p
                  className={`mb-0 fs-13 font-weight-401 revenue-text text-nowrap ${
                    sell ? "d-block" : "d-none"
                  }`}
                >
                  Email
                </p>
                <input
                  type="text"
                  placeholder="example@gmail.com"
                  className={`px-3 w-100 ja90mca yrugnvafj rounded-1 py-2 takreeban-bg black-d6d6d6 revenue-text ${
                    sell ? "d-block" : "d-none"
                  }`}
                />
                <select
                  value={wallet}
                  onChange={(e) => setWallet(e.target.value)}
                  className="form-select yrugnvafj rounded-1 py-2 takreeban-bg black-d6d6d6 revenue-text"
                >
                   <option value="WalletBalance">Wallet Balance</option>
                  <option value="CreditDebitCard">Credit / Debit Card</option>
                  <option value="PayPal">PayPal</option>
                  <option value="Payoneer">Payoneer</option>
                </select>

              </div>
            </div>
            <div className="d-flex px-3 mt-3">
              <div className="py-2 px-3 revenue-text fs-13 uarnvcuf">
                Amount
              </div>
              <input
                type="text"
                placeholder="0"
                className="yrugnvafj vkjldsaajf px-3 py-2 takreeban-bg black-d6d6d6 revenue-text w-100"
              />
            </div>
            <div className="d-flex px-3 mt-3">
              <div className="py-2 px-3 revenue-text fs-13 uarnvcuf">Price</div>
              <input
                type="text"
                placeholder="2.045585"
                className="yrugnvafj ja90mca px-3 py-2 takreeban-bg black-d6d6d6 revenue-text w-100"
              />
              <div className="py-2 px-3 revenue-text fs-13 fajmja">$</div>
            </div>
            <div className="d-flex px-3 mt-3">
              <div className="py-2 px-3 revenue-text fs-13 uarnvcuf">Total</div>
              <input
                type="text"
                placeholder="2700.16"
                className="yrugnvafj vkjldsaajf px-3 py-2 takreeban-bg black-d6d6d6 revenue-text w-100"
              />
            </div>
            <div
              className="my-4 d-flex flex-column justify-content-center px-3"
              style={{ gap: "10px" }}
            >
              <div className="d-flex justify-content-between align-items-center">
                <p className="mb-0 fs-13 revenue-text">
                  <span>Transaction Fees</span>
                  <span
                    className="ms-1 color-878a99"
                    style={{ fontSize: "11.5px" }}
                  >
                    (0.05%)
                  </span>
                </p>
                <p className="mb-0 fs-13 font-weight-401 home-sec-2-box-h5">
                  $1.08
                </p>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <p className="mb-0 fs-13 revenue-text">
                  <span>Minimum Received</span>
                  <span
                    className="ms-1 color-878a99"
                    style={{ fontSize: "11.5px" }}
                  >
                    (2%)
                  </span>
                </p>
                <p className="mb-0 fs-13 font-weight-401">$7.85</p>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <p className="mb-0 fs-13 revenue-text">
                  <span>Estimated Rate</span>
                </p>
                <p className="mb-0 fs-13 font-weight-401 home-sec-2-box-h5">
                  1 BTC - $34572.OO
                </p>
              </div>
            </div>
            <div className="px-3">
              <button
                className={`rounded-1 text-white border-0 w-100 py-2 fs-13 ${
                  buy ? "d-block" : "d-none"
                }`}
                style={{ background: "#405189" }}
              >
                Buy Coin
              </button>
              <button
                className={`rounded-1 text-white border-0 w-100 py-2 fs-13 ${
                  sell ? "d-block" : "d-none"
                }`}
                style={{ background: "#f06548" }}
              >
                Sell Coin
              </button>
            </div>
          </div>
        </div>
        <div className="py-4 d-flex gap-4 flex-wrap px-4">
          <div className="uapvkahif takreeban-bg rounded-1 py-2 products_scrollbar overflow-x-auto">
            <div className="d-flex align-items-center justify-content-between border-e9ebec px-3 pb-3 py-2">
              <h6 className="mb-0 source-chart-h6">Recent Activity</h6>
              <div style={{ fontSize: "12px" }}>
                <span className="fw-semibold">SORT BY: </span>
                <span className="color-878a99">Current Week</span>{" "}
                <MdKeyboardArrowDown color="#878a99" />
              </div>
            </div>
            <p
              className="mb-1 px-3 mt-3 font-weight-401 color-878a99"
              style={{ fontSize: "12px" }}
            >
              25 Dec 2021
            </p>
            <div className="d-flex flex-column gap-3 justify-content-center px-3 py-2">
              {recent_activiy_data_no_1.map((item) => {
                return (
                  <div
                    className="d-flex justify-content-between align-items-center"
                    key={item.id}
                  >
                    <div className="d-flex align-items-center gap-3">
                      <div className="rounded-circle bg-f3f6f9 p-2 d-flex align-items-center justify-content-center">
                        {item.icon}
                      </div>
                      <div className="d-flex justify-content-center flex-column gap-1">
                        <p
                          className="mb-0 home-sec-2-box-h5 font-weight-401 text-nowrap"
                          style={{ fontSize: "14px" }}
                        >
                          {item.name}
                        </p>
                        <div className="d-flex align-items-center gap-2">
                          <div
                            className="rounded-circle"
                            style={{
                              background: item.fah_bg,
                              padding: "2.5px",
                            }}
                          ></div>
                          <p
                            className="mb-0 text-nowrap"
                            style={{ color: "#8b8a99", fontSize: "12.5px" }}
                          >
                            {item.fah}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex flex-column align-items-end ms-2 ms-md-0">
                      <p
                        className="mb-0 fs-13 font-weight-401 text-nowrap"
                        style={{
                          color:
                            item.name === "Sent Ethereum"
                              ? "#878a99"
                              : "#0ab39c",
                        }}
                      >
                        {item.type}
                      </p>
                      <p className="mb-0 fs-13 color-878a99">{item.usd}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p
              className="mb-1 px-3 mt-2 font-weight-401 color-878a99"
              style={{ fontSize: "12px" }}
            >
              24 Dec 2021
            </p>
            <div className="d-flex flex-column gap-3 justify-content-center px-3 py-2">
              {recent_activiy_data_no_2.map((item) => {
                return (
                  <div
                    className="d-flex justify-content-between align-items-center"
                    key={item.id}
                  >
                    <div className="d-flex align-items-center gap-3">
                      <div className="rounded-circle bg-f3f6f9 p-2 d-flex align-items-center justify-content-center">
                        {item.icon}
                      </div>
                      <div className="d-flex justify-content-center flex-column gap-1">
                        <p
                          className="mb-0 home-sec-2-box-h5 font-weight-401 text-nowrap"
                          style={{ fontSize: "14px" }}
                        >
                          {item.name}
                        </p>
                        <div className="d-flex align-items-center gap-2">
                          <div
                            className="rounded-circle"
                            style={{
                              background: item.fah_bg,
                              padding: "2.5px",
                            }}
                          ></div>
                          <p
                            className="mb-0 text-nowrap"
                            style={{ color: "#8b8a99", fontSize: "12.5px" }}
                          >
                            {item.fah}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex flex-column align-items-end ms-2 ms-md-0">
                      <p
                        className="mb-0 fs-13 font-weight-401 text-nowrap"
                        style={{
                          color:
                            item.name === "Bought Litecoin"
                              ? "#0ab39c"
                              : "#f06548",
                        }}
                      >
                        {item.type}
                      </p>
                      <p className="mb-0 fs-13" style={{ color: "#878a99" }}>
                        {item.usd}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p
              className="mb-1 px-3 mt-2 font-weight-401 color-878a99"
              style={{ fontSize: "12px" }}
            >
              25 Dec 2021
            </p>
            <div className="d-flex flex-column gap-3 justify-content-center px-3 py-2">
              {recent_activiy_data_no_3.map((item) => {
                return (
                  <div
                    className="d-flex justify-content-between align-items-center"
                    key={item.id}
                  >
                    <div className="d-flex align-items-center gap-3">
                      <div className="rounded-circle bg-f3f6f9 p-2 d-flex align-items-center justify-content-center">
                        {item.icon}
                      </div>
                      <div className="d-flex justify-content-center flex-column gap-1">
                        <p
                          className="mb-0 home-sec-2-box-h5 font-weight-401 text-nowrap"
                          style={{ fontSize: "14px" }}
                        >
                          {item.name}
                        </p>
                        <div className="d-flex align-items-center gap-2">
                          <div
                            className="rounded-circle"
                            style={{
                              background: item.fah_bg,
                              padding: "2.5px",
                            }}
                          ></div>
                          <p
                            className="mb-0 text-nowrap"
                            style={{ color: "#8b8a99", fontSize: "12.5px" }}
                          >
                            {item.fah}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex flex-column align-items-end ms-2 ms-md-0">
                      <p
                        className="mb-0 fs-13 font-weight-401 text-nowrap"
                        style={{
                          color:
                            item.name === "Sent Ethereum"
                              ? "#878a99"
                              : "#0ab39c",
                        }}
                      >
                        {item.type}
                      </p>
                      <p className="mb-0 fs-13 color-878a99">{item.usd}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-center text-decoration-underline color-878a99 fs-13 pt-3">
              Load More
            </p>
          </div>
          <div className="uapvkahif takreeban-bg rounded-1 py-2">
            <div className="d-flex align-items-center justify-content-between px-3 pt-2 pb-3 border-e9ebec">
              <h6 className="mb-0 home-sec-2-box-h5">Top Performers</h6>
              <div className="d-flex gap-1">
                <p
                  className="view-all-apps-btn py-1 px-2 rounded-1 mb-0 d-flex align-items-center"
                  style={{ fontSize: "11px" }}
                >
                  1H
                </p>
                <p
                  className="view-all-apps-btn py-1 px-2 rounded-1 mb-0 d-flex align-items-center"
                  style={{ fontSize: "11px" }}
                >
                  1D
                </p>
                <p
                  className="view-all-apps-btn py-1 px-2 rounded-1 mb-0 d-flex align-items-center"
                  style={{ fontSize: "11px" }}
                >
                  7D
                </p>
                <p className="chart-top-boxes-last rounded-1">1M</p>
              </div>
            </div>
            <div className="d-flex flex-column ">
              {top_performers_data.map((item) => {
                return (
                  <div
                    className="d-flex justify-content-between px-3 border-e9ebec-dash py-2"
                    key={item.id}
                  >
                    <div className="d-flex align-items-center gap-3">
                      <img src={item.img} width={32} alt="" />
                      <div className="d-flex flex-column justify-content-center">
                        <p
                          className="mb-0  font-weight-401 home-sec-2-box-h5"
                          style={{ fontSize: "14px" }}
                        >
                          {item.name}
                        </p>
                        <p className="mb-0 fs-13 color-878a99">
                          {item.billions}
                        </p>
                      </div>
                    </div>
                    <div className="d-flex flex-column align-items-end gap-1">
                      <p
                        className="mb-0 home-sec-2-box-h5 font-weight-401"
                        style={{ fontSize: "14px" }}
                      >
                        {item.number}
                      </p>
                      <p
                        className="mb-0"
                        style={{
                          color:
                            item.name === "Avalanche" || item.name === "Binance"
                              ? "#f06548"
                              : "#21b8a2",
                          fontSize: "11.5px",
                        }}
                      >
                        {item.percentage}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="iafanmcu takreeban-bg rounded-1 py-2">
            <div className="d-flex align-items-center justify-content-between px-3 border-e9ebec pb-3 pt-2">
              <h6 className="mb-0 home-sec-2-box-h5">New Feed</h6>
              <p className="chart-top-boxes-last rounded-1">View all</p>
            </div>
            <div
              className="d-flex px-3 flex-column mt-3"
              style={{ gap: "20px" }}
            >
              {new_feed_data.map((item) => {
                return (
                  <div
                    key={item.id}
                    className="d-flex align-items-center gap-3"
                  >
                    <img
                      src={item.img}
                      className="rounded-1"
                      width={90}
                      alt=""
                    />
                    <div className="d-flex flex-column justify-content-center gap-1">
                      <p className="mb-0 home-sec-2-box-h5 fs-13 font-weight-401">
                        {item.text}
                      </p>
                      <div className="d-flex align-items-center gap-2">
                        <p
                          className="mb-0 color-878a99"
                          style={{ fontSize: "12.5px" }}
                        >
                          {item.date}
                        </p>
                        <p
                          className="mb-0 rounded-circle"
                          style={{ padding: "2px", background: "#878a99" }}
                        ></p>
                        <p
                          className="mb-0 color-878a99"
                          style={{ fontSize: "12.5px" }}
                        >
                          {item.time}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-center text-decoration-underline color-878a99 fs-13 pt-3">
              View all News
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Crypto;
