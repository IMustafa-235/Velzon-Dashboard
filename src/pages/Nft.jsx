import React, { useContext, useRef } from "react";
import { LayoutChangeContext } from "../context/LayoutChange";
import {
  MdOutlineKeyboardArrowRight,
  MdOutlineTrendingDown,
} from "react-icons/md";
import fnjf from "./../assets/fh;lmds.png";
import { BiDollarCircle } from "react-icons/bi";
import { BiDotsVerticalRounded } from "react-icons/bi";
import { IoArrowDownOutline } from "react-icons/io5";
import { IoIosSkipForward, IoMdArrowUp } from "react-icons/io";
import MarketplaceChart from "../components/MarketplaceChart";
import gif_no_1 from "./../assets/img-2.gif";
import { GoShareAndroid } from "react-icons/go";
import { FaEthereum } from "react-icons/fa6";
import PopularityChart from "./../components/PopularityChart";
import { FaArrowRight } from "react-icons/fa6";
import ula_1 from "./../assets/ula_1.jpg";
import ula_2 from "./../assets/ula_2.jpg";
import ula_3 from "./../assets/ula_3.jpg";
import ula_4 from "./../assets/ula_4.jpg";
import ula_6 from "./../assets/ula_6.jpg";
import ula_7 from "./../assets/ula_7.jpg";
import ula_5 from "./../assets/n_m_4.png";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import MultipleItems from "../components/Nft_Slider";
import Sparkline from "./../components/Sparkline";
import taw_1 from "./../assets/taw-img_1.jpg";
import taw_2 from "./../assets/taw-img_2.jpg";
import taw_3 from "./../assets/taw.gif";
import btc from "./../assets/btc.svg";
import ltc from "./../assets/ltc.svg";
import etc from "./../assets/etc.svg";
import dash from "./../assets/dash.svg";
import bnb from "./../assets/bnb.svg";
import usdt from "./../assets/usdt.svg";
import { MdOutlineTrendingUp } from "react-icons/md";
import { CountUp } from "use-count-up";
import { MdKeyboardArrowDown } from "react-icons/md";
import usa from "./../assets/us.svg";
import russia from "./../assets/russia.svg";
import spain from "./../assets/spain.svg";
import italy from "./../assets/italy.svg";
import germany from "./../assets/germany.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import avater_1 from "./../assets/avatar-1.jpg";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { Link } from "react-router-dom";
import Topbar from "../components/Topbar";

const Nft = () => {
  const { layout } = useContext(LayoutChangeContext);
  const chart_data_no_1 = [
    {
      id: 1,
      number: "36.48k",
      name: "Aetworks",
    },
    {
      id: 2,
      number: "92.54k",
      name: "Auction",
    },
    {
      id: 3,
      number: "8.62k",
      name: "Creators",
    },
  ];
  const histroy_of_bids_data = [
    {
      id: 1,
      img: ula_1,
      name: "Herbert Stokes",
      userName: "@herbert10",
      eth: "174.36 ETH",
    },
    {
      id: 2,
      img: ula_2,
      name: "Nancy Martino",
      userName: "@nancyMt",
      eth: "346.47 ETH",
    },
    {
      id: 3,
      img: ula_3,
      name: "Timothy Smith",
      userName: "@timothy",
      eth: "349.08 ETH",
    },
    {
      id: 4,
      img: ula_4,
      name: "Glen Matney",
      userName: "@matney10",
      eth: "852.34 ETH",
    },
    {
      id: 5,
      img: ula_5,
      name: "Michael Morris",
      userName: "@michael",
      eth: "4.071 ETH",
    },
    {
      id: 6,
      img: ula_6,
      name: "Alexis Clarke",
      userName: "@alexis_30",
      eth: "30.749 ETH",
    },
    {
      id: 7,
      img: ula_7,
      name: "Timothy Smith",
      userName: "@timothy",
      eth: "349.08 ETH",
    },
  ];
  const top_artworks_data = [
    {
      id: 1,
      img: ula_2,
      title: "One shop destination on",
      sales: "13,450 Sales",
      totalUSD: "235,000",
      status: "down",
      chartData: [42, 58, 50, 72, 68, 45, 55, 48, 36],
    },
    {
      id: 2,
      img: taw_1,
      title: "Coin Journal is dedicated",
      sales: "11,752 Sales",
      totalUSD: "632,000",
      status: "down",
      chartData: [70, 58, 50, 72, 68, 45, 55, 48, 36],
    },
    {
      id: 3,
      img: ula_6,
      title: "The Bitcoin-holding U.S.",
      sales: "7,526 Sales",
      totalUSD: "468,000",
      status: "down",
      chartData: [40, 58, 50, 72, 68, 45, 55, 48, 20],
    },
    {
      id: 4,
      img: ula_3,
      title: "Cryptocurrency Price Bitcoin",
      sales: "15,521 Sales",
      totalUSD: "265,000",
      status: "up",
      chartData: [70, 58, 50, 72, 68, 45, 55, 48, 36],
    },
    {
      id: 5,
      img: ula_7,
      title: "Dash, Ripple and Litecoin",
      sales: "12,652 Sales",
      totalUSD: "456,000",
      status: "up",
      chartData: [42, 58, 50, 72, 68, 45, 55, 48, 36],
    },
    {
      id: 6,
      img: taw_2,
      title: "The Cat X Takashi",
      sales: "11,745 Sales",
      totalUSD: "256,000",
      status: "down",
      chartData: [42, 58, 50, 72, 68, 45, 55, 48, 36],
    },
    {
      id: 7,
      img: ula_2,
      title: "Long-tailed Macaque",
      sales: "41,032 Sales",
      totalUSD: "745,000",
      status: "up",
      chartData: [42, 58, 50, 72, 68, 45, 55, 48, 36],
    },
    {
      id: 8,
      img: taw_3,
      title: "Evolved Reality",
      sales: "513,794 Sales",
      totalUSD: "870,000",
      status: "down",
      chartData: [42, 58, 50, 72, 68, 45, 55, 48, 36],
    },
  ];
  const recent_nfts_data = [
    {
      id: 1,
      img: ula_2,
      name: "Abstract Face Painting",
      type: "Artwork",
      volume_img: btc,
      volume: "48,568.025",
      tending_icon: <MdOutlineTrendingUp size={13} color="#0ab39c" />,
      hours_percentage: "5.26",
      creators: "6.8K",
      items: "18.0K",
    },
    {
      id: 2,
      img: taw_3,
      name: "Long-tailed Macaque",
      type: "Games",
      volume_img: ltc,
      volume: "87,142.027",
      tending_icon: <MdOutlineTrendingDown size={13} color="#f07459" />,
      hours_percentage: "3.07",
      creators: "2.6K",
      items: "6.3K",
    },
    {
      id: 3,
      img: ula_4,
      name: "Robotic Body Art",
      type: "Photography",
      volume_img: etc,
      volume: "33,847.961",
      tending_icon: <MdOutlineTrendingUp size={13} color="#0ab39c" />,
      hours_percentage: "7.13",
      creators: "7.5K",
      items: "14.6K",
    },
    {
      id: 4,
      img: ula_3,
      name: "Smillevers Crypto",
      type: "Artworks",
      volume_img: dash,
      volume: "73,654.421",
      tending_icon: <MdOutlineTrendingUp size={13} color="#0ab39c" />,
      hours_percentage: "0.97",
      creators: "5.3K",
      items: "36.4K",
    },
    {
      id: 5,
      img: ula_6,
      name: "Creative Filtered Portrait",
      type: "3d Style",
      volume_img: bnb,
      volume: "66,742.077",
      tending_icon: <MdOutlineTrendingDown size={13} color="#f07459" />,
      hours_percentage: "1.08",
      creators: "3.1K",
      items: "12.4K",
    },
    {
      id: 6,
      img: taw_1,
      name: "The Chirstoper",
      type: "Crypto Card",
      volume_img: usdt,
      volume: "34,736.209",
      tending_icon: <MdOutlineTrendingUp size={13} color="#0ab39c" />,
      hours_percentage: "4.52",
      creators: "7.2K",
      items: "25.0K",
    },
  ];
  const world_wide_top_creators_data = [
    {
      id: 1,
      img: usa,
      name: "United States",
      percentage: "34%",
    },
    {
      id: 2,
      img: russia,
      name: "Russia",
      percentage: "27%",
    },
    {
      id: 3,
      img: spain,
      name: "Spain",
      percentage: "21%",
    },
    {
      id: 4,
      img: italy,
      name: "Italy",
      percentage: "13%",
    },
    {
      id: 5,
      img: germany,
      name: "Germany",
      percentage: "5%",
    },
  ];

  const top_collection_data = [
    { img: taw_3, title: "3D Style", items: "4781+ Items" },
    { img: taw_2, title: "Collectibles", items: "3468+ Items" },
    { img: ula_6, title: "Artworks", items: "4700+ Items" },
    { img: ula_3, title: "Crypto Card", items: "743+ Items" },
  ];
  const popular_creators = [
    { img: avater_1, title: "Glen Matney", eth: "49,031 ETH" },
    { img: taw_1, title: "Alexis Clarke", eth: "81,369 ETH" },
    { img: ula_2, title: "Timothy Smith", eth: "4,754 ETH" },
    { img: ula_3, title: "Herbert Stokes", eth: "68,945 ETH" },
  ];

  const swiperRef = useRef();
  return (
    <div className="analytics-main-bg">
      <div className={`${layout === "horizontal" ? "container" : ""}`}>
        <Topbar heading={"NFT DASHBOARD"} last={"NFT Dashboard"} />
        <div className="py-4 d-flex aoitjvk align-items-start gap-4 px-4">
          <div className="naJFA9 d-flex flex-column justify-content-center gap-4">
            <div className="d-flex aiufafnafapj gap-4">
              <div className="rounded-1 shadow-sm oajfALKF takreeban-bg">
                <div className="bg-marketplace">
                  <div
                    className="d-flex align-items-center justify-content-between"
                    style={{ padding: "10px 13px" }}
                  >
                    <div className="d-flex flex-column justify-content-center gap-3">
                      <p className="mb-0">
                        Discover, Collect, Sell and Create your own{" "}
                        <span style={{ color: "#0ab39c" }}>NFTs.</span>
                      </p>
                      <p
                        className="mb-0"
                        style={{ fontSize: "11.5px", color: "#878a99" }}
                      >
                        The world's first and largest digital marketplace.
                      </p>
                      <div className="d-flex gap-3 fambnts">
                        <button className="rounded-1 ffpavafcm">
                          Discover Now
                        </button>
                        <button className="rounded-1 fahaafpkfak">
                          Create Your Own
                        </button>
                      </div>
                    </div>
                    <div className="ofa9jaf">
                      <img src={fnjf} width={130} alt="" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="JFOAlmf d-flex flex-column flex-lg-row gap-4">
                <div
                  className="rounded-1 shadow-sm takreeban-bg fjamaafvna d-flex flex-column gap-4"
                  style={{ padding: "10px 13px" }}
                >
                  <div className="d-flex justify-content-between">
                    <div className="d-flex align-items-center gap-3">
                      <div
                        style={{ padding: "11px" }}
                        className="d-flex align-items-center justify-content-center rounded-1 jagera"
                      >
                        <BiDollarCircle size={22} />
                      </div>
                      <p
                        className="mb-0"
                        style={{
                          fontSize: "11.5px",
                          color: "#878a99",
                          fontWeight: "420",
                        }}
                      >
                        TOTAL REVENUE
                      </p>
                    </div>
                    <BiDotsVerticalRounded color="#878a99" className="mt-1" />
                  </div>
                  <h5 className="mb-0 home-sec-2-box-h5 fw-semibold">
                    $
                    <CountUp
                      isCounting
                      end={559526.564}
                      duration={2.5}
                      decimalPlaces={3}
                      separator=","
                    />
                  </h5>
                  <div className="d-flex align-items-center gap-2">
                    <div className="oganga angajgaif d-flex align-items-center gap-1 rounded-1 fw-semibold">
                      <IoArrowDownOutline />
                      3.96 %
                    </div>
                    <p
                      className="mb-0"
                      style={{ color: "#878a99", fontSize: "11.5px" }}
                    >
                      vs. previous month
                    </p>
                  </div>
                </div>
                <div
                  className="rounded-1 shadow-sm takreeban-bg fjamaafvna d-flex flex-column gap-4"
                  style={{ padding: "10px 13px" }}
                >
                  <div className="d-flex justify-content-between">
                    <div className="d-flex align-items-center gap-3">
                      <div
                        style={{ padding: "11px" }}
                        className="d-flex align-items-center justify-content-center rounded-1 jagera"
                      >
                        <BiDollarCircle size={22} />
                      </div>
                      <p
                        className="mb-0"
                        style={{
                          fontSize: "11.5px",
                          color: "#878a99",
                          fontWeight: "420",
                        }}
                      >
                        ESTIMATED
                      </p>
                    </div>
                    <BiDotsVerticalRounded color="#878a99" className="mt-1" />
                  </div>
                  <h5 className="mb-0 home-sec-2-box-h5 fw-semibold">
                    $
                    <CountUp
                      isCounting
                      end={624562.564}
                      duration={3}
                      decimalPlaces={3}
                      separator=","
                    />
                  </h5>
                  <div className="d-flex align-items-center gap-2">
                    <div className="fkpajf angajgaif d-flex align-items-center gap-1 rounded-1 fw-semibold">
                      <IoMdArrowUp />
                      16.24 %
                    </div>
                    <p
                      className="mb-0"
                      style={{ color: "#878a99", fontSize: "11.5px" }}
                    >
                      vs. previous month
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="d-flex flex-column flex-lg-row">
              <div className="fghafaha rounded-1 shadow-sm takreeban-bg">
                <div className="d-flex align-items-center justify-content-between p-3">
                  <h6 className="mb-0 revenue-text">Marketplace</h6>
                  <div className="d-flex gap-1">
                    <p className="chart-top-boxes">ALL</p>
                    <p className="chart-top-boxes">1M</p>
                    <p className="chart-top-boxes">6M</p>
                    <p className="chart-top-boxes-last">IY</p>
                  </div>
                </div>
                <div className="chart-second-div-1">
                  {chart_data_no_1.map((item) => (
                    <div
                      key={item.id}
                      className="analytic-chart-second-div-item takreeban-bg"
                    >
                      <p
                        className="mb-0 chart-fkafma"
                        style={{ fontSize: "14px", fontWeight: "420" }}
                      >
                        {item.number?.startsWith("$") && "$"}

                        <CountUp
                          isCounting
                          end={parseFloat(item.number?.replace(/[^0-9.]/g, ""))}
                          duration={2.5}
                          decimalPlaces={
                            parseFloat(item.number?.replace(/[^0-9.]/g, "")) %
                              1 !==
                            0
                              ? 3
                              : 0
                          }
                          separator=","
                        />

                        {item.number?.includes("%") && "%"}
                        {item.number?.includes("k") && "k"}
                        {item.number?.includes("M") && "M"}
                      </p>
                      <p
                        className="mb-0 chart-pfka text-center"
                        style={{ fontSize: "13px" }}
                      >
                        {item.name}
                      </p>
                    </div>
                  ))}
                </div>
                <MarketplaceChart />
              </div>
              <div className="amsfOAMF takreeban-bg shadow-sm rounded-1 px-4 py-4">
                <div className="d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-2">
                    <div>
                      <img
                        src={gif_no_1}
                        className="rounded-circle img-fluid object-fit-cover"
                        style={{ height: "1.9rem", width: "1.9rem" }}
                        alt=""
                      />
                    </div>
                    <div className="d-flex flex-column justify-content-center">
                      <p
                        className="mb-0"
                        style={{ fontSize: "15px", fontWeight: "400" }}
                      >
                        Trendy Fashion Portraits
                      </p>
                      <p
                        className="mb-0"
                        style={{ fontSize: "11px", color: "#8f939f" }}
                      >
                        Artwork
                      </p>
                    </div>
                  </div>
                  <div>
                    <GoShareAndroid size={17} color="#878a99" />
                  </div>
                </div>
                <div className="d-flex flex-column justify-content-center gap-3 py-4">
                  <div className="d-flex flex-column justify-content-center gap-2">
                    <div className="d-flex align-items-center gap-1">
                      <FaEthereum size={19} color="#405189" />
                      <h5 className="mb-0 home-sec-2-box-h5 fw-bold">
                        346.12 ETH
                      </h5>
                    </div>
                    <p
                      className="mb-0"
                      style={{ fontSize: "12px", color: "#0ab39c" }}
                    >
                      +586.85 (40.6%)
                    </p>
                  </div>
                  <p
                    className="mb-0"
                    style={{ color: "#878a99", fontSize: "12px" }}
                  >
                    NFT art is a digital asset that is collectable, unique, and
                    non-transferrable, Cortes explained Every NFT is unique
                    duplicated.
                  </p>
                </div>
                <div className="d-flex flex-column justify-content-center gap-4">
                  <div className="d-flex align-items-start justify-content-between">
                    <div className="d-flex flex-column justify-content-center">
                      <p
                        className="mb-0"
                        style={{ fontSize: "12.5px", color: "#878a99" }}
                      >
                        Current Bid
                      </p>
                      <p
                        style={{ fontSize: "18px" }}
                        className="mb-0 home-sec-2-box-h5 fw-semibold"
                      >
                        342.74 ETH
                      </p>
                    </div>
                    <div className="d-flex flex-column justify-content-center">
                      <p
                        className="mb-0"
                        style={{ fontSize: "12.5px", color: "#878a99" }}
                      >
                        Highest Bid
                      </p>
                      <p
                        style={{ fontSize: "18px" }}
                        className="mb-0 home-sec-2-box-h5 fw-semibold"
                      >
                        342.74 ETH
                      </p>
                    </div>
                  </div>
                  <p className="mb-0" style={{ fontSize: "12px" }}>
                    The countdown has ended!
                  </p>
                  <div className="d-flex gap-4 justify-content-center">
                    <div className="w-50">
                    <Link to="/nft-item-details">
                    <button
                      className="py-2 w-100 rounded-1 border-0 d-flex aling-items-center justify-content-center text-white"
                      style={{ backgroundColor: "#405189", fontSize: "12px" }}
                    >
                      View Details
                    </button>
                    </Link>
                    </div>
                    <div className="w-50">
                    <button
                      className="py-2 w-100 rounded-1 border-0 d-flex align-items-center justify-content-center text-white"
                      style={{ backgroundColor: "#299cdb", fontSize: "12px" }}
                    >
                      Bid Now
                    </button></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="d-flex flex-column gap-4 faf39JSO">
            <div className="rounded-1 shadow-sm px-3 pt-3 takreeban-bg uairkjvzjUF">
              <PopularityChart />
            </div>
            <div className="shadow-sm rounded-1 py-3 takreeban-bg ajfafU0TWLM products_scrollbar">
              <div className="d-flex align-items-center justify-content-between border-e9ebec px-3 pb-3">
                <h6 className="mb-0 source-chart-h6">History of Bids</h6>
                <Link to="/nft-item-details" className="text-decoration-none">
                  <div
                    className="d-flex align-items-center gap-2"
                    style={{ fontSize: "13px", color: "#878a99" }}
                  >
                    <span>See All</span> <FaArrowRight size={12} />
                  </div>
                </Link>
              </div>
              <div className="d-flex flex-column justify-content-center">
                {histroy_of_bids_data.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="d-flex justify-content-between px-3 align-items-center border-e9ebec py-2"
                    >
                      <div className="d-flex align-items-center gap-3">
                        <img
                          src={item.img}
                          width={33}
                          className="rounded-circle"
                          alt=""
                        />
                        <div className="d-flex flex-column justify-content-center">
                          <p className="mb-0" style={{ fontSize: "14px" }}>
                            {item.name}
                          </p>
                          <p
                            className="mb-0"
                            style={{ fontSize: "13px", color: "#878a99" }}
                          >
                            {item.userName}
                          </p>
                        </div>
                      </div>
                      <p className="mb-0" style={{ fontSize: "13.5px" }}>
                        {item.eth}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <div className="d-flex gap-4 flex-lg-row flex-column px-4">
          <div className="omfamaf9iwqks">
            <div className="d-flex justify-content-between align-items-center pb-3">
              <p
                className="mb-0 home-sec-2-box-h5"
                style={{ fontSize: "18px", fontWeight: "500" }}
              >
                Featured NFTs Artworks
              </p>
              <div className="d-flex gap-3">
                <button
                  onClick={() => swiperRef.current?.slidePrev()}
                  className="rounded-1 afjafbtnsk"
                >
                  <IoIosArrowBack size={19} />
                </button>
                <button
                  onClick={() => swiperRef.current?.slideNext()}
                  className="rounded-1 afjafbtnsk"
                >
                  <IoIosArrowForward size={19} />
                </button>
              </div>
            </div>
            <div className="d-flex gap-4">
              <MultipleItems swiperRef={swiperRef} />
            </div>
          </div>
          <div
            className="takreeban-bg rounded-1 shadow-sm jaf33FJ products_scrollbar w-100"
            style={{ maxHeight: "407px", overflowY: "auto" }}
          >
            <div className="py-3 px-3 w-100 d-flex align-items-center justify-content-between location-heading-parent">
              <h6 className="mb-0 sales-h6">Top Artworks</h6>
              <button
                className="export-report-btn rounded-1"
                style={{ fontSize: "11px" }}
              >
                See All
              </button>
            </div>
            <div className="d-flex flex-column justify-content-center px-3">
              {top_artworks_data.map((item) => {
                return (
                  <div
                    key={item.id}
                    className="d-flex align-items-center justify-content-between py-2 mfajfama"
                  >
                    <div
                      className="d-flex align-items-center"
                      style={{ gap: "13px" }}
                    >
                      <img
                        src={item.img}
                        className="rounded-circle"
                        width={45}
                        alt=""
                      />
                      <div
                        className="d-flex flex-column justify-content-center gap-1"
                        style={{ maxWidth: "100px" }}
                      >
                        <p
                          className="mb-0 a295lkmv"
                          style={{
                            fontSize: "13.5px",
                            lineHeight: "17px",
                            fontWeight: "401",
                          }}
                        >
                          {item.title}
                        </p>
                        <p
                          className="mb-0"
                          style={{ fontSize: "12px", color: "#878a99" }}
                        >
                          {item.sales}
                        </p>
                      </div>
                    </div>
                    <div className="d-flex align-items-center gap-4">
                      <Sparkline chart={item.chartData} status={item.status} />
                      <div className="d-flex flex-column justify-content-center gap-1">
                        <p
                          className="mb-0"
                          style={{
                            fontSize: "13.5px",
                            lineHeight: "17px",
                            fontWeight: "401",
                          }}
                        >
                          {item.totalUSD}
                        </p>
                        <p
                          className="mb-0 a295lkmv"
                          style={{ fontSize: "12px", color: "#878a99" }}
                        >
                          Total USD
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="py-4 d-flex flex-wrap px-4 gap-4">
          <div className="pt-2 shadow-sm rounded-1 flna takreeban-bg">
            <div className="d-flex align-items-center justify-content-between border-e9ebec px-3 pb-3 py-2">
              <h6 className="mb-0 source-chart-h6">Recent NFTs</h6>
              <div style={{ fontSize: "12px" }}>
                <span className="fw-semibold">SORT BY: </span>
                <span style={{ color: "#878a99" }}>Popular</span>{" "}
                <MdKeyboardArrowDown color="#878a99" />
              </div>
            </div>
            <div>
              <div className="overflow-x-auto products_scrollbar">
                <table className="table deal-status-table project-famjfa align-middle mb-0">
                  <thead>
                    <tr className="text-nowrap">
                      <th>Collection</th>
                      <th>Volumne</th>
                      <th>24 %</th>
                      <th>Creators</th>
                      <th>Items</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recent_nfts_data.map((item) => {
                      return (
                        <tr key={item.id}>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <img
                                src={item.img}
                                width={30}
                                alt=""
                                className="rounded-circle"
                              />
                              <div className="d-flex flex-column justify-content-center">
                                <p
                                  className="mb-0 nsananvakn text-nowrap"
                                  style={{
                                    fontSize: "13px",
                                    fontWeight: "401",
                                  }}
                                >
                                  {item.name}
                                </p>
                                <p
                                  className="mb-0 "
                                  style={{ fontSize: "12px", color: "#898c9a" }}
                                >
                                  {item.type}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <img src={item.volume_img} width={24} alt="" />
                              <p className="mb-0" style={{ fontSize: "13px" }}>
                                {item.volume}
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              {item.tending_icon}{" "}
                              <span
                                style={{ color: "#21b8a2", fontSize: "13px" }}
                              >
                                {item.hours_percentage}
                              </span>
                            </div>
                          </td>
                          <td style={{ fontSize: "13px" }}>{item.creators}</td>
                          <td style={{ fontSize: "13px" }}>{item.items}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="py-2 rounded-1 shadow-sm takreeban-bg kjfa1jf">
            <div className="d-flex align-items-center justify-content-between px-3 b-a pb-2">
              <p className="mb-0" style={{ fontSize: "14px" }}>
                Worldwide Top Creators
              </p>
              <button
                className="export-report-btn rounded-1"
                style={{ fontSize: "10px" }}
              >
                Export Report
              </button>
            </div>
            <div className="fa158fj"></div>
            <div className="d-flex flex-column py-2 gap-2 px-3">
              {world_wide_top_creators_data.map((item) => {
                return (
                  <div
                    key={item.id}
                    className="d-flex justify-content-between align-items-center"
                  >
                    <div className="d-flex align-items-center gap-2">
                      <img
                        src={item.img}
                        width={15}
                        className="rounded-1"
                        alt=""
                      />
                      <p className="mb-0" style={{ fontSize: "12px" }}>
                        {item.name}
                      </p>
                    </div>
                    <p className="mb-0" style={{ fontSize: "12px" }}>
                      {item.percentage}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="d-flex flex-column gap-4 kjfa1jf">
            <div className="shadow-sm rounded-1 takreeban-bg pt-2">
              <div className="d-flex align-items-center justify-content-between px-3 b-a pb-2">
                <p className="mb-0" style={{ fontSize: "14px" }}>
                  Top Collections
                </p>
                <Link to="/nft-collection">
                  <button
                    className="export-report-btn rounded-1"
                    style={{ fontSize: "10px" }}
                  >
                    See All <FaArrowRight size={10} />
                  </button>
                </Link>
              </div>
              <div className="d-flex p-3">
                <Swiper
                  modules={[Autoplay]}
                  slidesPerView={1}
                  loop={true}
                  autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                  }}
                >
                  {top_collection_data.map((card, index) => (
                    <SwiperSlide key={index}>
                      <div>
                        <div className="position-relative">
                          <img src={card.img} className="rounded-1 a0kfit" />

                          <div className="d-flex align-items-center justify-content-between position-absolute afj2ufalk ms-2 rounded-1">
                            <div>
                              <p
                                className="mb-0 text-white"
                                style={{ fontSize: "14px" }}
                              >
                                {card.title}
                              </p>

                              <p
                                className="mb-0"
                                style={{ fontSize: "12px", color: "#dbd4d8" }}
                              >
                                {card.items}
                              </p>
                            </div>

                            <div className="rounded-circle d-flex align-items-center justify-content-center bg-white p-1">
                              <FaArrowRight size={10} color="#209a8a" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
            <div className="shadow-sm rounded-1 takreeban-bg pt-2 pb-3">
              <div className="d-flex align-items-center justify-content-between px-3 b-a pb-2">
                <p className="mb-0" style={{ fontSize: "14px" }}>
                  Popular Creators
                </p>
                <Link to="/nft-creators">
                <button
                  className="export-report-btn rounded-1"
                  style={{ fontSize: "10px" }}
                >
                  See All <FaArrowRight size={10} />
                </button>
                </Link>
              </div>
              <Swiper
                modules={[Autoplay]}
                slidesPerView={1}
                loop={true}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
                style={{ width: "100%" }}
              >
                {popular_creators.map((item, index) => {
                  return (
                    <SwiperSlide key={index}>
                      <div
                        className="d-flex justify-content-between align-items-start px-3"
                        style={{ width: "100%" }}
                      >
                        <div className="d-flex align-items-center gap-3 pb-3 pt-3 pt-lg-0">
                          <img
                            src={item.img}
                            className="rounded-1"
                            alt=""
                            style={{
                              width: "47px",
                              height: "47px",
                              objectFit: "cover",
                            }}
                          />
                          <div className="d-flex flex-column justify-content-center">
                            <p className="mb-0" style={{ fontSize: "16.5px" }}>
                              {item.title}
                            </p>
                            <div className="d-flex align-items-center gap-1">
                              <FaEthereum size={13} color="#405189" />
                              <p
                                className="mb-0"
                                style={{ color: "#9194a1", fontSize: "13px" }}
                              >
                                {item.eth}
                              </p>
                            </div>
                          </div>
                        </div>
                        <HiOutlineDotsHorizontal className="mt-3" size={16} />
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nft;
