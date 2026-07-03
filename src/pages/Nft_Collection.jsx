import React, { useContext, useRef, useState } from "react";
import { LayoutChangeContext } from "../context/LayoutChange";
import { IoMdSearch } from "react-icons/io";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import img_1 from "./../assets/taw-img_1.jpg";
import img_2 from "./../assets/ula_6.jpg";
import img_3 from "./../assets/gitno_4.gif";
import img_4 from "./../assets/taw-img_2.jpg"
import img_6 from "./../assets/gitno_1.gif";
import img_11 from "./../assets/img-2.gif";
import img_12 from "./../assets/taw.gif";
import img_13 from "./../assets/gitno_2.gif";
import img_14 from "./../assets/ula_3.jpg";
import img_15 from "./../assets/ula_7.jpg";
import img_16 from "./../assets/ula_2.jpg";
import { GoArrowRight } from "react-icons/go";
import { CountUp } from "use-count-up";
import Topbar from "../components/Topbar";

const Nft_Collection = () => {
    const data = [
        {
            id:1,
            image_no_1: img_4,
            image_no_2: img_11,
            image_no_3: img_12,
            image_no_4: img_2,
            type: "Artwork",
            num: 206,
        },
        {
            id:2,
            image_no_1: img_15,
            image_no_2: img_13,
            image_no_3: img_6,
            image_no_4: img_14,
            type: "Crypto Card",
            num: 743,
        },
        {
            id:3,
            image_no_1: img_1,
            image_no_2: img_3,
            image_no_3: img_13,
            image_no_4: img_16,
            type: "Music",
            num: 679,
        },
        {
            id:4,
            image_no_1: img_2,
            image_no_2: img_12,
            image_no_3: img_11,
            image_no_4: img_15,
            type: "Games",
            num: 341,
        },
        {
            id:5,
            image_no_1: img_1,
            image_no_2: img_3,
            image_no_3: img_13,
            image_no_4: img_16,
            type: "Photogrophy",
            num: 1452,
        },
        {
            id:6,
            image_no_1: img_15,
            image_no_2: img_13,
            image_no_3: img_6,
            image_no_4: img_14,
            type: "3D Style",
            num: 4781,
        },
        {
            id:7,
            image_no_1: img_4,
            image_no_2: img_11,
            image_no_3: img_12,
            image_no_4: img_2,
            type: "Collectibles",
            num: 3568,
        },
        {
            id:8,
            image_no_1: img_2,
            image_no_2: img_12,
            image_no_3: img_11,
            image_no_4: img_15,
            type: "Vedios",
            num: 1674,
        },
    ]
  const { layout } = useContext(LayoutChangeContext);
  return (
    <div>
      <div className="analytics-main-bg">
        <div className={`${layout === "horizontal" ? "container" : ""}`}>
          <Topbar heading={"COLLECTIONS"} last={"Collections"}/>
          <div className="p-4">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
              <p
                className="mb-0 home-sec-2-box-h5"
                style={{ fontSize: "16px", fontWeight: "401" }}
              >
               Top Collections
              </p>
              <div className="d-flex gap-3">
              <div className="d-flex align-items-center rounded-1 ps-2 takreeban-bg faj18j">
              <IoMdSearch size={18} className="nav-icons" />
              <input
                type="text"
                className="nft-collection-input takreeban-bg py-2 ps-2 pe-3 rounded-1 home-sec-2-box-h5"
                placeholder="Search..."
              />
            </div>
            <button className="d-flex justify-content-between nft-collection-date-btn takreeban-bg align-items-center rounded-1 home-sec-2-box-h5">Today <MdOutlineKeyboardArrowDown/></button>
              </div>
            </div>
            <div className="d-flex flex-wrap gap-4 pt-3">
                {
                    data.map((item)=>{
                        return <div key={item.id} className="p-3 rounded-1 takreeban-bg shadow-sm d-flex flex-column align-items-center gap-1 ajfajf19">
                        <div className="d-flex align-items-center gap-1 w-100 h-100">
                        <div className="d-flex flex-column justify-content-center gap-1 w-50 h-100">
                            <img src={item.image_no_1} style={{ height:"60%"}}  className=" rounded-1 object-fit-cover" alt="" />
                            <img src={item.image_no_2} style={{height:"40%"}} className=" rounded-1 object-fit-cover" alt="" />
                        </div>
                        <div className="d-flex flex-column justify-content-center gap-1 w-50 h-100">
                            <img src={item.image_no_3} style={{height:"40%"}} className=" rounded-1 object-fit-cover" alt="" />
                            <img src={item.image_no_4} style={{ height:"60%"}}  className=" rounded-1 object-fit-cover" alt="" />
                        </div>
                        </div>
                        <div className="d-flex justify-content-between pt-2 w-100">
                            <div className="d-flex align-items-center gap-1">
                                <p className="mb-0 home-sec-2-box-h5" style={{fontWeight:"401"}}>{item.type}</p>
                                <div className="rounded-1 ajf14kafj d-flex align-items-center justify-content-center fkpajf"><p className="mb-0 fw-semibold">{item.num}</p></div>
                            </div>
                            <p className="mb-0 home-sec-2-box-h5 d-flex align-items-center gap-1" style={{fontSize:"13px"}}>View All <GoArrowRight/></p>
                        </div>
                    </div>
                    })
                }
            </div>
            <div className="d-flex align-items-center justify-content-between gap-3 flex-column flex-lg-row pt-4">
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
      </div>
    </div>
  );
};

export default Nft_Collection;
