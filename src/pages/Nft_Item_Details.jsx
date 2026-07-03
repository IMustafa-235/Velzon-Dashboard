import React, { useContext, useRef, useState } from "react";
import { LayoutChangeContext } from "../context/LayoutChange";
import {
  MdOutlineKeyboardArrowRight,
  MdOutlineTrendingDown,
} from "react-icons/md";
import main_img from "./../assets/ula_7.jpg";
import { FaFire, FaStar } from "react-icons/fa";
import img_1 from "./../assets/taw-img_1.jpg";
import img_2 from "./../assets/ula_6.jpg";
import img_3 from "./../assets/gitno_4.gif";
import img_4 from "./../assets/taw-img_2.jpg";
import { HiDotsHorizontal } from "react-icons/hi";
import { IoStarSharp } from "react-icons/io5";
import { FaEthereum } from "react-icons/fa";
  import img_5 from "./../assets/ula_2.jpg";
  import img_6 from "./../assets/gitno_1.gif";
  import img_7 from "./../assets/avatar-1.jpg";
  import img_8 from "./../assets/sfaf.png";
  import img_9 from "./../assets/chashme_wali_larki.jpg";
  import img_10 from "./../assets/n_m_4.png";
import img_11 from "./../assets/fap.jpg";
import img_12 from "./../assets/fap2.jpg";
import img_13 from "./../assets/fap3.jpg";
import { IoStarHalf } from "react-icons/io5";
import Topbar from "../components/Topbar";

const Nft_Item_Details = () => {
  const { layout } = useContext(LayoutChangeContext);
  const [placeBidBox, setPlaceBidBox] = useState(true);
  const [additionalInformationBox, setAdditionalInformation] = useState(false);
  const [detailsBox, setDetailsBox] = useState(false);
  const item_data = [
    {
      id: 1,
      thing: "Price : ",
      value_icon: <FaEthereum />,
      value: "83.06 ETH",
    },
    {
      id: 2,
      thing: "Highest Bid",
      value: "104.63 ETH",
    },
    {
      id: 3,
      thing: "Stock",
      value: "12/58 Sale",
    },
    {
      id: 4,
      thing: "Auction Ends:",
      value: "00 : 00 : 00 : 00",
    },
  ];
  const place_bid_data = [
    {
      id: 1,
      bid_img: img_5,
      bid_name: "Brave Tigers NFT",
      eth: "0.235 ETH",
      user_img: img_7,
      user_name: "Alexis Clarke",
      type: "Creator",
      time: "29 min ago",
    },
    {
      id: 2,
      bid_img: img_2,
      bid_name: "Creative filtered portrait",
      eth: "571.24 ETH",
      user_img: img_8,
      user_name: "Glen Matney",
      type: "Creator",
      time: "37 min ago",
    },
    {
      id: 3,
      bid_img: img_6,
      bid_name: "Evolved Reality",
      eth: "130.39 ETH",
      user_img: img_9,
      user_name: "Herbert Stokes",
      type: "Creator",
      time: "1 hour ago",
    },
    {
      id: 4,
      bid_img: img_4,
      bid_name: "Robotic Body Art",
      eth: "81.72 ETH",
      user_img: img_10,
      user_name: "Michael Morris",
      type: "Creator",
      time: "1 hour ago",
    },
  ];
  const details_data = [
    {
      id: 1,
      thing: "Size",
      value: "650 x 650px (66.8 KB)",
    },
    {
      id: 2,
      thing: "Brand",
      value: "Patterns arts & culture",
    },
    {
      id: 3,
      thing: "Formats",
      value: "JPEG / PNG / PDF",
    },
    {
      id: 5,
      thing: "Token",
      value: "VLZ74516523",
    },
    {
      id: 6,
      thing: "Blockchain",
      value: "Ethereum",
    },
    {
      id: 7,
      thing: "Contacts",
      value: "E545D145S5646544DS541SFDB213C5Z",
    },
  ];
  const rating_reviews_star_line_data = [
    {
      id: 1,
      stars: 5,
      line: "50%",
      value: 2758,
    },
    {
      id: 2,
      stars: 4,
      line: "20%",
      value: 1063,
    },
    {
      id: 3,
      stars: 3,
      line: "20%",
      value: 997,
    },
    {
      id: 4,
      stars: 2,
      line: "10%",
      value: 408,
    },
    {
      id: 5,
      stars: 1,
      line: "5%",
      value: 274,
    },
  ];
  const reviews = [
    {
      id:1,
      rating: 4.0,
      massege: "Great at this price, Product quality and look is awesome.",
      name: "Nancy",
      date: "06 Jul, 21",
    },
    {
      id:2,
      rating: 4.2,
      massege: "Good product. I am so happy.",
      name: "Joseph",
      date: "06 Jul, 21",
    },
    {
      id:3,
      rating: 4.1,
      massege: "Nice Product, Good Quality.",
      name: "Jimmy",
      date: "24 Jun, 21",
    },
  ]
  return (
    <div className="analytics-main-bg">
      <div className={`${layout === "horizontal" ? "container" : ""}`}>
        <Topbar heading={"ITEM DETAILS"} last={"Item Details"}/>
        <div className="py-4 px-4">
          <div className="d-flex flex-column flex-lg-row align-items-start gap-4 shadow-sm takreeban-bg rounded-1 p-3">
            <div className="d-flex flex-column gap-4 nft_item_sec-1_p1">
              <div className="position-relative nft-card">
                <img
                  src={main_img}
                  style={{ width: "100%", height: "100%" }}
                  className="rounded-1"
                  alt=""
                />
                <div className="nft-item-hot-box">
                  <span>
                    <FaFire className="me-1" />
                    Hot
                  </span>
                </div>
                <div className="d-flex justify-content-between p-3 jfa3528j">
                  <div className="col-2">
                    <img src={img_1} className="rounded-1 h-w-100" alt="" />
                  </div>
                  <div className="col-2">
                    <img src={img_2} className="rounded-1 h-w-100" alt="" />
                  </div>
                  <div className="col-2">
                    <img src={img_3} className="rounded-1 h-w-100" alt="" />
                  </div>
                  <div className="col-2">
                    <img src={img_4} className="rounded-1 h-w-100" alt="" />
                  </div>
                </div>
              </div>
              <button className="place_bit_btn rounded-1 border-0 py-2">
                Place Bid
              </button>
            </div>
            <div className="nft_item_sec-1_p2 d-flex flex-column justify-content-center">
              <div className="d-flex justify-content-between align-items-end pe-2">
                <div className="d-flex align-items-center gap-2 rounded-1 ajjfa92kgf fw-semibold">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    fill="#309fdc"
                    stroke="#309fdc"
                    strokeWidth="4"
                    viewBox="0 0 256 256"
                  >
                    <path d="M251,123.13c-.37-.81-9.13-20.26-28.48-39.61C196.63,57.67,164,44,128,44S59.37,57.67,33.51,83.52C14.16,102.87,5.4,122.32,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212s68.63-13.66,94.48-39.51c19.36-19.35,28.12-38.79,28.49-39.61A12.08,12.08,0,0,0,251,123.13Zm-46.06,33C183.47,177.27,157.59,188,128,188s-55.47-10.73-76.91-31.88A130.36,130.36,0,0,1,29.52,128,130.45,130.45,0,0,1,51.09,99.89C72.54,78.73,98.41,68,128,68s55.46,10.73,76.91,31.89A130.36,130.36,0,0,1,226.48,128,130.45,130.45,0,0,1,204.91,156.12ZM128,84a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,84Zm0,64a20,20,0,1,1,20-20A20,20,0,0,1,128,148Z" />
                  </svg>
                  <p className="mb-0">8,634 people views this</p>
                </div>
                <HiDotsHorizontal color="#405189" size={14} />
              </div>
              <div className="pt-3 pb-5">
                <h5 className="home-sec-2-box-h5">Patterns Arts & Culture</h5>
                <div className="d-flex align-items-center flex-wrap gap-4">
                  <p
                    className="mb-0"
                    style={{ fontSize: "13px", fontWeight: "401" }}
                  >
                    <span style={{ color: "#9d9fab" }}>Creators : </span>
                    <span style={{ color: "#4b5b90" }}>Nancy Martino</span>
                  </p>
                  <p
                    className="mb-0"
                    style={{ fontSize: "13px", fontWeight: "401" }}
                  >
                    <span style={{ color: "#9d9fab" }}>Seller : </span>
                    <span className="home-sec-2-box-h5">Rickey Teran</span>
                  </p>
                  <p
                    className="mb-0"
                    style={{ fontSize: "13px", fontWeight: "401" }}
                  >
                    <span style={{ color: "#9d9fab" }}>Published : </span>
                    <span className="home-sec-2-box-h5">29 April, 2022</span>
                  </p>
                </div>
                <div className="d-flex align-items-center flex-wrap gap-3 py-3">
                  <div className="d-flex gap-2">
                    <IoStarSharp color="#f7b84b" size={16} />
                    <IoStarSharp color="#f7b84b" size={16} />
                    <IoStarSharp color="#f7b84b" size={16} />
                    <IoStarSharp color="#f7b84b" size={16} />
                    <IoStarSharp color="#f7b84b" size={16} />
                  </div>
                  <p
                    className="mb-0"
                    style={{ fontSize: "13px", color: "#8a8d9b" }}
                  >
                    ( 5.50k Customer Review )
                  </p>
                </div>
                <div className="d-flex justify-content-between flex-column flex-md-row">
                  {item_data.map((item) => {
                    return (
                      <div
                        key={item.id}
                        className="rounded-1 d-flex flex-column justify-content-center align-items-center skaf10"
                      >
                        <p
                          className="mb-0"
                          style={{ color: "#878a99", fontSize: "13px" }}
                        >
                          {item.thing}
                        </p>
                        <div
                          className={`d-flex align-items-center gap-2 ${
                            item.value === "83.06 ETH" ? "green-free-trail" : ""
                          }`}
                          style={{ fontSize: "16px" }}
                        >
                          {item.value_icon}
                          <span
                            className={`home-sec-2-box-h5 ${
                              item.value === "83.06 ETH"
                                ? "green-free-trail"
                                : ""
                            }`}
                          >
                            {item.value}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="d-flex flex-column justify-content-center gap-1 pt-4">
                  <p
                    className="mb-0 home-sec-2-box-h5"
                    style={{ fontSize: "14px", fontWeight: "401" }}
                  >
                    Description :
                  </p>
                  <p
                    className="mb-0"
                    style={{ fontSize: "13px", color: "#878a99" }}
                  >
                    Cultural patterns are the similar behaviors within similar
                    situations we witness due to shared beliefs, values, norms
                    and social practices that are steady over time. In art, a
                    pattern is a repetition of specific visual elements. The
                    dictionary.com definition of "pattern" is: an arrangement of
                    repeated or corresponding parts, decorative motifs, etc.
                  </p>
                </div>
              </div>
              <div>
                <p
                  className="mb-0 home-sec-2-box-h5 pb-3"
                  style={{ fontSize: "14px", fontWeight: "401" }}
                >
                  Product Description :
                </p>
                <div
                  className="d-flex align-items-center flex-wrap gap-1"
                  style={{ fontSize: "13px", fontWeight: "401" }}
                >
                  <p
                    className={`mb-0 px-3 py-2 almfaf02kf ${
                      placeBidBox ? "pd-active" : ""
                    }`}
                    onClick={() => {
                      setPlaceBidBox(true);
                      setDetailsBox(false);
                      setAdditionalInformation(false);
                    }}
                  >
                    Place Bids
                  </p>
                  <p
                    className={`mb-0 px-3 py-2 almfaf02kf ${
                      additionalInformationBox ? "pd-active" : ""
                    }`}
                    onClick={() => {
                      setPlaceBidBox(false);
                      setDetailsBox(false);
                      setAdditionalInformation(true);
                    }}
                  >
                    Additional Information
                  </p>
                  <p
                    className={`mb-0 px-3 py-2 almfaf02kf ${
                      detailsBox ? "pd-active" : ""
                    }`}
                    onClick={() => {
                      setPlaceBidBox(false);
                      setDetailsBox(true);
                      setAdditionalInformation(false);
                    }}
                  >
                    Details
                  </p>
                </div>
                <div className={`${placeBidBox ? "d-block" : "d-none"}`}>
                  <div className="overflow-x-auto pt-4 pb-3 px-4 akfjaf91o">
                    <table
                      style={{
                        overflowY: "auto",
                      }}
                      className="w-100"
                    >
                      <tbody className="tablebody">
                        {place_bid_data.map((item) => (
                          <tr key={item.id} className="border-e9ebec">
                            <td className="py-2 px-3">
                              <div className="d-flex align-items-center gap-3">
                                <img
                                  src={item.bid_img}
                                  alt=""
                                  width={35}
                                  className="rounded-1"
                                />
                                <span
                                  style={{ fontSize: "13.5px" }}
                                  className="text-nowrap fw-semibold home-sec-2-box-h5"
                                >
                                  {item.bid_name}
                                </span>
                              </div>
                            </td>

                            <td
                              className="py-1 px-3 text-nowrap home-sec-2-box-h5"
                              style={{ fontSize: "13px" }}
                            >
                              {item.eth}
                            </td>

                            <td className="py-2 px-3">
                              <div className="d-flex align-items-center gap-2">
                                <img
                                  src={item.user_img}
                                  alt=""
                                  width={35}
                                  className="rounded-1"
                                />
                                <div>
                                  <div
                                    style={{ fontSize: "14px" }}
                                    className="text-nowrap home-sec-2-box-h5"
                                  >
                                    {item.user_name}
                                  </div>
                                  <small
                                    style={{
                                      fontSize: "13px",
                                      color: "#878a99   ",
                                    }}
                                  >
                                    {item.type}
                                  </small>
                                </div>
                              </div>
                            </td>

                            <td
                              className="py-3 px-3 text-nowrap home-sec-2-box-h5"
                              style={{ fontSize: "13px" }}
                            >
                              {item.time}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div
                  className={`${
                    additionalInformationBox ? "d-block" : "d-none"
                  }`}
                >
                  <div className="overflow-x-auto pt-4 pb-3 px-4 akfjaf91o">
                    <table className="details-table w-100">
                      {details_data.map((item) => {
                        return (
                          <tr key={item.id} className="border-e9ebec">
                            <td className="fw-semibold home-sec-2-box-h5 py-2 px-2">
                              {item.thing}
                            </td>
                            <td className="home-sec-2-box-h5 fmakjaof px-2">
                              {item.value}
                            </td>
                          </tr>
                        );
                      })}
                    </table>
                  </div>
                </div>
                <div className={`${detailsBox ? "d-block" : "d-none"}`}>
                  <div className="pt-4 pb-3 px-4 akfjaf91o">
                    <p
                      className="mb-3 home-sec-2-box-h5"
                      style={{ fontSize: "16.5px", fontWeight: "401" }}
                    >
                      Patterns arts & culture
                    </p>
                    <p className="mb-2" style={{ fontSize: "13px" }}>
                      Cultural patterns are the similar behaviors within similar
                      situations we witness due to shared beliefs, values, norms
                      and social practices that are steady over time. In art, a
                      pattern is a repetition of specific visual elements. The
                      dictionary.com definition of "pattern" is: an arrangement
                      of repeated or corresponding parts, decorative motifs,
                      etc.
                    </p>
                    <ul
                      className="d-flex flex-column justify-content-center p-0 ms-3 gap-2 afnaijf"
                      style={{ fontSize: "13px" }}
                    >
                      <li className="">On digital or printed media</li>
                      <li>For commercial and personal projects</li>
                      <li>From anywhere in the world</li>
                      <li>Full copyrights sale</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div
                className="d-flex flex-column align-items-end flex-lg-row gap-4"
                style={{ paddingTop: "40px" }}
              >
                <div className="d-flex flex-column justify-content-center ajfoi32ikf">
                  <p
                    className="mb-0 home-sec-2-box-h5 pb-3"
                    style={{ fontSize: "14px", fontWeight: "401" }}
                  >
                    Ratings & Reviews
                  </p>
                  <div className="d-flex py-2 px-3 rounded-1 justify-content-between bg-f3f6f9 align-items-center">
                    <div className="d-flex gap-2">
                      <IoStarSharp size={18} color="#f7b84b" />
                      <IoStarSharp size={18} color="#f7b84b" />
                      <IoStarSharp size={18} color="#f7b84b" />
                      <IoStarSharp size={18} color="#f7b84b" />
                      <IoStarHalf size={18} color="#f7b84b" />
                    </div>
                    <p
                      className="mb-0 home-sec-2-box-h5"
                      style={{ fontSize: "14px", fontWeight: "401" }}
                    >
                      4.8 out of 5
                    </p>
                  </div>
                  <p
                    className="mb-0 text-center mt-2 mb-4"
                    style={{ fontSize: "13px", color: "#878a99" }}
                  >
                    Total <span className="fw-semibold">7.32k </span>reviews
                  </p>
                  <div
                    className="d-flex justify-content-center flex-column"
                    style={{ gap: "12px" }}
                  >
                    {rating_reviews_star_line_data.map((item) => {
                      return (
                        <div
                          key={item.id}
                          className="d-flex justify-content-between align-items-center"
                        >
                          <p
                            className="mb-0 home-sec-2-box-h5"
                            style={{ fontSize: "13px", fontWeight: "401" }}
                          >
                            {item.stars} star
                          </p>
                          <div className="star-line-nft-item rounded-3">
                            <div
                              className="star-line-nft-item-value rounded-3"
                              style={{
                                width: item.line,
                                backgroundColor:
                                  item.line === "10%"
                                    ? "#f7b84b"
                                    : item.line === "5%"
                                    ? "#f06548"
                                    : "#0ab39c",
                              }}
                            ></div>
                          </div>
                          <p
                            className="mb-0"
                            style={{
                              fontSize: "13px",
                              color: "#878a99",
                              fontWeight: "401",
                            }}
                          >
                            {item.value}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="afq014ka">
                  <p
                    className="mb-3 home-sec-2-box-h5"
                    style={{ fontSize: "14px", fontWeight: "401" }}
                  >
                    Reviews:
                  </p>
                  <div className="overflow-y-auto products_scrollbar">
                    <div className="alkfau09r">
                  <div className="rounded-1 location-heading-parent p-3">
                    <div className="d-flex flex-column gap-3 justify-content-center">
                      <div className="d-flex gap-4 align-items-center">
                        <div className="d-flex gap-2">
                          <IoStarSharp size={14} color="#f7b84b" />
                          <IoStarSharp size={14} color="#f7b84b" />
                          <IoStarSharp size={14} color="#f7b84b" />
                          <IoStarSharp size={14} color="#f7b84b" />
                          <IoStarSharp size={14} color="#f7b84b" />
                        </div>
                        <p
                          className="mb-0 home-sec-2-box-h5"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          Superb Artwork
                        </p>
                      </div>
                      <div className="d-flex gap-2">
                        <img
                          src={img_11}
                          className="rounded-1"
                          width={51}
                          height={45}
                          alt=""
                        />
                        <img
                          src={img_12}
                          className="rounded-1"
                          width={51}
                          alt=""
                        />
                        <img
                          src={img_13}
                          className="rounded-1"
                          width={51}
                          alt=""
                        />
                      </div>
                      <div className="d-flex justify-content-between align-items-center">
                        <p
                          className="mb-0 home-sec-2-box-h5"
                          style={{ fontSize: "14px", fontWeight: "401" }}
                        >
                          Henry
                        </p>
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", color:"#9194a1"}}
                        >
                          12 Jul, 21
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex flex-column gap-3 mt-3">
                    {
                      reviews.map((item)=>{
                        return <div key={item.id} className="d-flex flex-column justify-content-center p-3 rounded-1 location-heading-parent gap-3">
                        <div className="d-flex gap-4 align-items-center">
                          <div className="amkf19u1r"><p className="mb-0 d-flex align-items-center gap-1 fw-semibold" style={{color:"white"}}><IoStarSharp style={{marginTop:"-2px"}} size={10} />{item.rating}</p></div>
                          <p className="mb-0" style={{color:"#898c9b", fontSize:"13px",}}>{item.massege}</p>
                        </div>
                        <div className="d-flex justify-content-between align-items-center">
                        <p
                          className="mb-0 home-sec-2-box-h5"
                          style={{ fontSize: "14px", fontWeight: "401" }}
                        >
                          {item.name}
                        </p>
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", color:"#9194a1"}}
                        >
                          {item.date}
                        </p>
                      </div>
                      </div>
                      })
                    }
                    </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nft_Item_Details;
