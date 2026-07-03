import React, { useContext, useState } from "react";
import Topbar from "../components/Topbar";
import { LayoutChangeContext } from "../context/LayoutChange";
import { IoMdSearch } from "react-icons/io";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import img_6 from "./../assets/avatar-1.jpg";
import img_8 from "./../assets/n_m_2.png";
import img_9 from "./../assets/n_m_4.png";
import img_10 from "./../assets/ula_1.jpg";
import img_11 from "./../assets/avatar-9.jpg";
import img_12 from "./../assets/ping-imgg.jpg";
import img_13 from "./../assets/chashme_wali_larki.jpg";
import img_14 from "./../assets/n_m_3.png";
import { GoLocation } from "react-icons/go";
import { FaRegClock } from "react-icons/fa6";
import { IoIosStar } from "react-icons/io";
import { BsBookmarkStarFill } from "react-icons/bs";
import { BsBookmark } from "react-icons/bs";

const Job_Candidate_Lists = () => {
  const [bookMarked, setBookMarked] = useState([]);
  const [searchQuery, setSearchQuery] = useState("")
  const { layout } = useContext(LayoutChangeContext);
  const data = [
    {
      id: 1,
      img: img_10,
      name: "Tonya Noble",
      type: "Web Designer",
      location: "Cullera, Spain",
      time: "Part Time",
      stars: "4.2",
      rating: "2.2k Ratings",
    },
    {
      id: 2,
      img: img_6,
      name: "Nicholas Ball",
      type: "Assistant / Store Keeper",
      location: "San Lorenzo",
      time: "Full Time",
      stars: "4.1",
      rating: "1.72k Ratings",
    },
    {
      id: 3,
      img: img_9,
      name: "Zynthia Marrow",
      type: "Assistant / Store Keeper",
      location: "Cullera, Spain",
      time: "Freelancer",
      stars: "4.0",
      rating: "42.5k Ratings",
    },
    {
      id: 4,
      img: img_8,
      name: "Philippa Santiago",
      type: "Project Manager",
      location: "Ugashik, US",
      time: "Part Time",
      stars: "4.3",
      rating: "15k Ratings",
    },
    {
      id: 5,
      img: img_12,
      name: "Elizabeth Allen",
      type: "Education Training",
      location: "Zuweihir, UAE",
      time: "Freelancer",
      stars: "3.5",
      rating: "7.3k Ratings",
    },
    {
      id: 6,
      img: img_13,
      name: "Cassian Jenning",
      type: "Graphic Designer",
      location: "Limestone, US",
      time: "Part Time",
      stars: "4.3",
      rating: "13.2k Ratings",
    },
    {
      id: 7,
      img: img_14,
      name: "Scott Holt",
      type: "UI/UX Designer",
      location: "Germany",
      time: "Part Time",
      stars: "3.5",
      rating: "7.3k Ratings",
    },
    {
      id: 8,
      img: img_12,
      name: "Philbert Schwartz",
      type: "React Developer",
      location: "Zuweihir, UAE",
      time: "Full Time",
      stars: "4.1",
      rating: "1.74k Ratings",
    },
  ];

  const book_mark_func = (id) => {
    setBookMarked((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
};

const filter_candidates = data.filter((candidate) => {
    return candidate.name.toLowerCase().includes(searchQuery.toLowerCase())
})

  return (
    <div className="analytics-main-bg">
      <div className={`${layout === "horizontal" ? "container" : ""}`}>
        <Topbar heading={"LIST VIEW"} last={"List View"} />
        <div className="p-4">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
            <button className="d-flex align-items-center gap-2 rounded-1 add-task-btn px-3 justify-content-center align-items-center mt-3 py-2">
              <span>+</span>
              <span>Add Candidate</span>
            </button>
            <div className="d-flex gap-3">
              <div className="d-flex align-items-center rounded-1 ps-2 takreeban-bg faj18j">
                <IoMdSearch size={18} className="nav-icons" />
                <input
                value={searchQuery}
                  type="text"
                  className="nft-collection-input takreeban-bg py-2 ps-2 pe-3 rounded-1 home-sec-2-box-h5"
                  placeholder="Search for candidate nar"
                  onChange={(e)=>setSearchQuery(e.target.value)}
                />
              </div>
              <button className="d-flex justify-content-between nft-collection-date-btn takreeban-bg align-items-center rounded-1 home-sec-2-box-h5">
                Yesterday <MdOutlineKeyboardArrowDown />
              </button>
            </div>
          </div>
          <div className="d-flex flex-column gap-2 py-4">
            {filter_candidates.map((item) => {
              return (
                <div
                  key={item.id}
                  className="d-flex flex-column flex-md-row justify-content-between gap-3 gap-md-0 align-items-lg-center p-3 shadow-sm rounded-1 takreeban-bg"
                > 
                  <div
                    className="d-flex align-items-lg-center justify-content-between flex-md-row flex-column gap-3 gap-md-0"
                    style={{ width: "43%", gap: "20%" }}
                  >
                    <div className="d-flex align-items-lg-center gap-3 flex-column flex-md-row">
                      <img
                        src={item.img}
                        width={50}
                        className="rounded-1"
                        alt=""
                      />
                      <div className="d-flex flex-column justify-content-center gap-2">
                        <p
                          className="mb-0 home-sec-2-box-h5"
                          style={{ fontWeight: "401" }}
                        >
                          {item.name}
                        </p>
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", color: "#878a99" }}
                        >
                          {item.type}
                        </p>
                      </div>
                    </div>
                    <div className="d-flex align-items-center gap-4">
                      <div
                        className="d-flex align-items-center gap-2"
                        style={{ fontSize: "13px" }}
                      >
                        <GoLocation color="#405189" />
                        <p className="mb-0 text-nowrap" style={{ color: "#878a99" }}>
                          {item.location}
                        </p>
                      </div>
                      <div
                        className="d-flex align-items-center gap-2"
                        style={{ fontSize: "11px" }}
                      >
                        <FaRegClock color="#405189" />
                        <span
                          className={`status-badge text-nowrap ${
                            item.time === "Full Time"
                              ? "fkpajf"
                              : item.time === "Freelancer"
                              ? "blueueui"
                              : "oganga"
                          }`}
                        >
                          {item.time}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div
                    className="d-flex justify-content-between align-items-lg-center flex-column flex-md-row gap-3 ms-md-3"
                    style={{ width: "40%" }}
                  >
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className="d-flex align-items-center justify-content-center rounded-1 gap-1 fw-semibold"
                        style={{
                          padding: "1px 5px",
                          background: "#0ab39c",
                          color: "white",
                          fontSize: "10px",
                        }}
                      >
                        <IoIosStar /> {item.stars}
                      </div>
                      <p
                        className="mb-0 text-nowrap"
                        style={{ fontSize: "13px", color: "#878a99" }}
                      >
                        {item.rating}
                      </p>
                    </div>
                    <div className="d-flex align-items-center gap-1">
                      <button className="d-flex align-items-center gap-2 home-first-sec-add-btn rounded-1 py-2 px-3 text-nowrap">
                        {" "}
                        View Details
                      </button>
                      <button
                        className="d-flex align-items-center rounded-1 oganga bookmark-btn"
                        onClick={() => book_mark_func(item.id)}
                      >
                        {bookMarked[item.id] ? (
                          <BsBookmarkStarFill />
                        ) : (
                          <BsBookmark />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="d-flex justify-content-end">
                <div className="d-flex gap-2">
                    <button className="rounded-1 py-1 px-2 takreeban-bg location-heading-parent" style={{color:"#8b919f", fontSize:"13px"}}>Previous</button>
                    <button className="rounded-1 py-1 px-2 takreeban-bg location-heading-parent home-sec-2-box-h5" style={{fontSize:"13px"}}>1</button>
                    <button className="rounded-1 py-1 px-2 takreeban-bg location-heading-parent home-sec-2-box-h5" style={{fontSize:"13px"}}>2</button>
                    <button className="rounded-1 py-1 px-2 takreeban-bg location-heading-parent home-sec-2-box-h5" style={{fontSize:"13px"}}>3</button>
                    <button className="rounded-1 py-1 px-2 takreeban-bg location-heading-parent" style={{color:"#8b919f", fontSize:"13px"}}>Next</button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Job_Candidate_Lists;
