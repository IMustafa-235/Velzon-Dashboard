import React, { useContext, useRef, useState } from "react";
import { LayoutChangeContext } from "../context/LayoutChange";
import { IoMdSearch } from "react-icons/io";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import Topbar from "../components/Topbar";
import img_1 from "./../assets/ula_2.jpg";
import img_2 from "./../assets/chashme_wali_larki.jpg";
import img_3 from "./../assets/ula_4.jpg";
import img_4 from "./../assets/taw.gif";
import img_5 from "./../assets/n_m_4.png";
import img_6 from "./../assets/ula_3.jpg";
import img_7 from "./../assets/ula_7.jpg";
import img_8 from "./../assets/taw-img_1.jpg";
import { FaEthereum } from "react-icons/fa";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import img_9 from "./../assets/gitno_3.jpg";
import img_10 from "./../assets/gitno_4.gif";
import img_11 from "./../assets/img-2.gif";
import img_12 from "./../assets/gitno_1.gif";
import img_13 from "./../assets/n_m_2.png";
import img_14 from "./../assets/n_m_3.png";
import img_15 from "./../assets/gitno_2.gif";
import img_16 from "./../assets/ula_1.jpg";
import { Link } from "react-router-dom";

const Nft_Creators = () => {
  const { layout } = useContext(LayoutChangeContext);
  const data_no_1 = [
    {
      id: 1,
      img: img_1,
      name: "Timothy Smith",
      eth: "4,754 ETH",
    },
    {
      id: 2,
      img: img_2,
      name: "Alexis Clarke",
      eth: "81,369 ETH",
    },
    {
      id: 3,
      img: img_3,
      name: "Glen Matney",
      eth: "13,156 ETH",
    },
    {
      id: 4,
      img: img_4,
      name: "Herbert Stokes",
      eth: "34,754 ETH",
    },
    {
      id: 5,
      img: img_5,
      name: "Michael Morris",
      eth: "13,841 ETH",
    },
    {
      id: 6,
      img: img_6,
      name: "Nancy Martino",
      eth: "26,834 ETH",
    },
    {
      id: 7,
      img: img_7,
      name: "Mary Cousar",
      eth: "18,034 ETH",
    },
    {
      id: 8,
      img: img_8,
      name: "James Morris",
      eth: "63,710 ETH",
    },
  ];
  const data_no_2 = [
    {
      id: 1,
      img: img_9,
      person_img: img_13,
      name: "Michael Morris",
      products: "9784 Products",
      btn: "Unfollow",
    },
    {
      id: 2,
      img: img_10,
      person_img: img_14,
      name: "Charles Kubik",
      products: "4678 Products",
      btn: "Follow",
    },
    {
      id: 3,
      img: img_7,
      person_img: img_3,
      name: "Alexis Clarke",
      products: "861 Products",
      btn: "Unfollow",
    },
    {
      id: 4,
      img: img_3,
      person_img: img_15,
      name: "James Morris",
      products: "30174 Products",
      btn: "Unfollow",
    },
    {
      id: 5,
      img: img_10,
      person_img: img_5,
      name: "Herbert Stokes",
      products: "6487 Products",
      btn: "Follow",
    },
    {
        id: 6,
        img: img_9,
        person_img: img_13,
        name: "Michael Morris",
        products: "9784 Products",
        btn: "Unfollow",
      },
    {
      id: 7,
      img: img_11,
      person_img: img_14,
      name: "Tonya Mobble",
      products: "364 Products",
      btn: "Follow",
    },
    {
        id: 8,
        img: img_7,
        person_img: img_3,
        name: "Alexis Clarke",
        products: "861 Products",
        btn: "Unfollow",
      },
    {
        id: 9,
        img: img_1,
        person_img: img_15,
        name: "Kewin Dawson",
        products: "861 Products",
        btn: "Follow",
      },
    {
        id: 10,
        img: img_12,
        person_img: img_16,
        name: "Glen Matney",
        products: "7809 Products",
        btn: "Unfollow",
      },
  ];
  return (
    <div className="analytics-main-bg">
      <div className={`${layout === "horizontal" ? "container" : ""}`}>
        <Topbar heading={"CREATORS"} last={"Creators"} />
        <div className="p-4">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
            <button className="px-3 py-2 border-0 aifmvaihg rounded-1">
              + Add New
            </button>
            <div className="d-flex gap-3">
              <div className="d-flex align-items-center rounded-1 ps-2 takreeban-bg faj18j">
                <IoMdSearch size={18} className="nav-icons" />
                <input
                  type="text"
                  className="nft-collection-input takreeban-bg py-2 ps-2 pe-3 rounded-1 home-sec-2-box-h5"
                  placeholder="Search..."
                />
              </div>
              <button className="d-flex justify-content-between nft-collection-date-btn takreeban-bg align-items-center rounded-1 home-sec-2-box-h5">
                Yesterday <MdOutlineKeyboardArrowDown />
              </button>
            </div>
          </div>
        </div>
        <div className="d-flex gap-4 flex-wrap px-4">
          {data_no_1.map((item) => {
            return (
              <div
                key={item.id}
                className="takreeban-bg rounded-1 shadow-sm d-flex align-items-center justify-content-between aiurkafjaai"
                style={{ padding: "13px" }}
              >
                <div className="d-flex align-items-center gap-3">
                  <img src={item.img} width={47} className="rounded-1" alt="" />
                  <div className="d-flex flex-column gap-1 justify-content-center">
                    <Link to="/pages-profile" className="text-decoration-none"><h6 className="mb-0 home-sec-2-box-h5">{item.name}</h6></Link>
                    <div
                      className="d-flex align-items-center gap-1"
                      style={{ color: "#878a99", fontSize: "13px" }}
                    >
                      <FaEthereum color="#405189" />
                      <p className="mb-0">{item.eth}</p>
                    </div>
                  </div>
                </div>
                <div className="pe-2" style={{ marginTop: "-11px" }}>
                  <HiOutlineDotsHorizontal color="#405189" />
                </div>
              </div>
            );
          })}
        </div>
        <div className="py-4 px-4">
          <h6 className="mb-0 home-sec-2-box-h5 fw-semibold pb-4">
            Creators Grid Lists
          </h6>
          <div className="d-flex flex-wrap gap-4">
            {data_no_2.map((item) => {
              return (
                <div
                  key={item.id}
                  className="d-flex flex-column shadow-sm rounded-1 takreeban-bg aoitvnjajf card border-0"
                >
                  <img
                    src={item.img}
                    className="object-fit-cover card-img-top"
                    height={120}
                    alt=""
                  />
                  <div
                    className="d-flex flex-column align-items-center justify-content-center px-3 pb-3"
                    style={{ marginTop: "-33px" }}
                  >
                    <div className="rounded-circle home-bg p-1">
                      <img
                        src={item.person_img}
                        alt=""
                        style={{
                          width: "65px",
                          height: "65px",
                          borderRadius: "50%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <Link to="/pages-profile" className="text-decoration-none"><h6 className="my-2 home-sec-2-box-h5">{item.name}</h6></Link>
                    <p
                      className="mb-0"
                      style={{ fontSize: "13px", color: "#878aa6" }}
                    >
                      {item.products}
                    </p>
                    <p
                      className="my-2 text-center px-3"
                      style={{ fontSize: "13px", color: "#878aa6" }}
                    >
                      You can make an NFT of a digital painting, a text, a piece
                      of music, a video.
                    </p>
                    <button
                      className="w-100 py-2 border-0 rounded-1 fkpajf"
                      style={{ marginTop: "10px", fontSize: "13px" }}
                    >
                      {item.btn}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="d-flex align-items-center justify-content-between gap-3 flex-column flex-lg-row pb-4 px-4">
                <p className="mb-0" style={{fontSize:"13.5px", color:"#878a99"}}>Showing <span className="fw-semibold">1</span> to <span className="fw-semibold">8</span> of <span className="fw-semibold">12</span> entries</p>
                <div className="d-flex gap-2">
                    <button className="rounded-1 py-1 px-2 takreeban-bg location-heading-parent" style={{color:"#8b919f", fontSize:"13px"}}>Previous</button>
                    <button className="rounded-1 py-1 px-2 takreeban-bg location-heading-parent home-sec-2-box-h5" style={{fontSize:"13px"}}>1</button>
                    <button className="rounded-1 py-1 px-2 takreeban-bg location-heading-parent home-sec-2-box-h5" style={{fontSize:"13px"}}>2</button>
                    <button className="rounded-1 py-1 px-2 takreeban-bg location-heading-parent home-sec-2-box-h5" style={{fontSize:"13px"}}>3</button>
                    <button className="rounded-1 py-1 px-2 takreeban-bg location-heading-parent home-sec-2-box-h5" style={{fontSize:"13px"}}>4</button>
                    <button className="rounded-1 py-1 px-2 takreeban-bg location-heading-parent home-sec-2-box-h5" style={{fontSize:"13px"}}>5</button>
                    <button className="rounded-1 py-1 px-2 takreeban-bg location-heading-parent" style={{color:"#8b919f", fontSize:"13px"}}>Next</button>
                </div>
            </div>
      </div>
    </div>
  );
};

export default Nft_Creators;
