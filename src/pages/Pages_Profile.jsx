import React, { useEffect, useState, useContext } from "react";
import img_1 from "./../assets/avatar-1.jpg";
import { RiMapPinUserLine } from "react-icons/ri";
import { PiBuildingOffice } from "react-icons/pi";
import { FiEdit } from "react-icons/fi";
import { RiGlobalFill } from "react-icons/ri";
import { FaGithub } from "react-icons/fa";
import { FaDribbble } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { LuUserRoundPlus } from "react-icons/lu";
import img_2 from "./../assets/sfaf.png";
import img_3 from "./../assets/ping-imgg.jpg";
import img_4 from "./../assets/chashme_wali_larki.jpg";
import img_5 from "./../assets/pp_1.jpg";
import img_6 from "./../assets/pp_2.jpg";
import img_7 from "./../assets/pp_3.jpg";
import { FaUserTie } from "react-icons/fa6";
import { FiGlobe } from "react-icons/fi";
import AccordionToday from "../components/Today_Chat_Pages_Profile_Accordian";
import AccordionWeekly from "../components/Weekly_Chat_Pages_Profile_Accordian";
import ProfileDocument from "../components/Profile_Page_Documents";
import AccordionMonthly from "../components/Monthly_Chat_Pages_Profile_Accordian";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import Pages_Profile_Activities from "../components/Pages_Profile_Activities";
import Profile_ProjectCard from "../components/Page_Profile_Projects_Card";
import Profile_Project_Part from "../components/Profile_Project_Part";
import { Link } from "react-router-dom";
import { LayoutChangeContext } from "../context/LayoutChange";

const Pages_Profile = () => {
  const { layout } = useContext(LayoutChangeContext);
  const [overView, setOverView] = useState(true);
  const [activities, setActivites] = useState(false);
  const [projects, setProjects] = useState(false);
  const [documets, setDocuments] = useState(false);
  const [progress, setProgress] = useState(0);
  const [todayChat, setTodayChat] = useState(true);
  const [weeklyChat, setWeekChat] = useState(false);
  const [monthlyChat, setMonthlyChat] = useState(false);
  useEffect(() => {
    setTimeout(() => {
      setProgress(30);
    }, 100);
  }, []);

  const data_no_1 = [
    {
      id: 1,
      type: "Full Name :",
      value: "Anna Adame",
    },
    {
      id: 2,
      type: "Mobile :",
      value: "+(1) 987 6543",
    },
    {
      id: 3,
      type: "E-mail :",
      value: "daveadame@velzon.com",
    },
    {
      id: 4,
      type: "Location :",
      value: "California, United States",
    },
    {
      id: 5,
      type: "Joining Date :",
      value: "24 Nov 2021",
    },
  ];
  const skills_data = [
    {
      id: 1,
      skill: "Photoshop",
    },
    {
      id: 2,
      skill: "illustrator",
    },
    {
      id: 3,
      skill: "HTML",
    },
    {
      id: 4,
      skill: "CSS",
    },
    {
      id: 5,
      skill: "Javascript",
    },
    {
      id: 6,
      skill: "Php",
    },
    {
      id: 7,
      skill: "Python",
    },
  ];

  const suggestion_data = [
    {
      id: 1,
      img: img_2,
      name: "Esther James",
      passion: "Frontend Developer",
    },
    {
      id: 2,
      img: img_3,
      name: "Jacqueline Steve",
      passion: "UI/UX Designer",
    },
    {
      id: 3,
      img: img_4,
      name: "George Whalen",
      passion: "Backend Developer",
    },
  ];

  const popular_post_data = [
    {
      id: 1,
      img: img_5,
      post_text: "Design your apps in your own way",
      date: "15 Dec 2021",
    },
    {
      id: 2,
      img: img_6,
      post_text: "Smartest Applications for Business",
      date: "28 Nov 2021",
    },
    {
      id: 3,
      img: img_7,
      post_text: "George Whalen",
      date: "21 Nov 2021",
    },
  ];

  return (
    <div className="home-bg">
       <div className={`${layout === "horizontal" ? "container" : ""}`}>
      <div className={`profile-page-bg-img ${layout==="horizontal"?"it82fagh" : ""}`}>
        <div className="d-flex justify-content-between align-items-lg-center flex-column flex-lg-row px-4 py-4">
          <div className="d-flex align-items-start gap-4 auprmf">
            <div className="rounded-circle p-1 home-bg">
              <img src={img_1} className="rounded-circle" width={90} alt="" />
            </div>
            <div className="d-flex flex-column justify-content-center pt-2">
              <h4 className="mb-0 text-white">Anna Adame</h4>
              <p
                className="mb-0"
                style={{
                  fontSize: "13px",
                  color: "#d0d4cf",
                  paddingTop: "2px",
                }}
              >
                Owner & Founder
              </p>
              <div className="d-flex gap-3 mt-3 aurnva">
                <div
                  className="d-flex align-items-center gap-1"
                  style={{ fontSize: "13px", color: "#99a2b2" }}
                >
                  <RiMapPinUserLine
                    size={16}
                    color="#c2cad9"
                    style={{ strokeWidth: 0.3 }}
                  />
                  <span>California, United States</span>
                </div>
                <div
                  className="d-flex align-items-center gap-1"
                  style={{ fontSize: "13px", color: "#99a2b2" }}
                >
                  <PiBuildingOffice
                    size={16}
                    color="#c2cad9"
                    style={{ strokeWidth: 0.3 }}
                  />
                  <span>Themesbrand</span>
                </div>
              </div>
            </div>
          </div>
          <div className="d-flex gap-5 mt-4 mt-md-0">
            <div className="d-flex flex-column align-items-center gap-1">
              <h5 className="mb-0 text-white">24.3K</h5>
              <p
                className="mb-0"
                style={{ fontSize: "14px", color: "#9da5bd" }}
              >
                Followers
              </p>
            </div>
            <div className="d-flex flex-column align-items-center gap-1">
              <h5 className="mb-0 text-white">24.3K</h5>
              <p
                className="mb-0"
                style={{ fontSize: "14px", color: "#9da5bd" }}
              >
                Followers
              </p>
            </div>
          </div>
        </div>
        <div className="d-flex justify-content-between px-4 mt-md-5 flex-column flex-md-row pb-4 pb-md-0">
          <div className="d-flex gap-3 profile-page-btns flex-wrap">
            <button
              className={`fmu655kj5 ${overView ? "autnga185" : "qiaiag"}`}
              onClick={() => {
                setOverView(true);
                setActivites(false);
                setProjects(false);
                setDocuments(false);
              }}
            >
              Overview
            </button>
            <button
              className={`fmu655kj5 ${activities ? "autnga185" : "qiaiag"}`}
              onClick={() => {
                setOverView(false);
                setActivites(true);
                setProjects(false);
                setDocuments(false);
              }}
            >
              Activities
            </button>
            <button
              className={`fmu655kj5 ${projects ? "autnga185" : "qiaiag"}`}
              onClick={() => {
                setOverView(false);
                setActivites(false);
                setProjects(true);
                setDocuments(false);
              }}
            >
              Projects
            </button>
            <button
              className={`fmu655kj5 ${documets ? "autnga185" : "qiaiag"}`}
              onClick={() => {
                setOverView(false);
                setActivites(false);
                setProjects(false);
                setDocuments(true);
              }}
            >
              Documents
            </button>
          </div>
          <Link to="/pages-profile-settings" style={{textDecoration:"none"}}>
          <button
            className="d-flex justify-content-center align-items-center gap-2 fahaafpkfak rounded-1 mt-3 mt-md-0 px-3 py-2 border-0 text-white apoumvaj"
            style={{ fontSize: "13px" }}
          >
            <FiEdit /> Edit Profile
          </button>
          </Link>
        </div>
      </div>
      <div className={`parts-of-pages-profile-content w-100 py-4 py-lg-0 ${layout==="horizontal"? "ps-lg-4 pe-lg-5" : "px-4"}`}>
        <div className={`${overView ? "d-block" : "d-none"}`}>
          <div className="d-flex align-items-start gap-4 oiuagtnvap flex-column flex-lg-row">
            <div className="d-flex flex-column gap-4 utqjagaghhag">
              <div className="shadow-sm rounded-1 takreeban-bg p-3 d-flex flex-column gap-5 justify-content-center">
                <h6 className="mb-0 home-sec-2-box-h5">
                  Complete Your Profile
                </h6>
                <div className="progress-wrapper position-relative">
                  <span
                    className="progress-label"
                    style={{ left: `${progress}%` }}
                  >
                    {progress}%
                  </span>
                  <div className="progress custom-progress d-flex align-items-center">
                    <div
                      className="progress-bar custom-bar ms-1 rounded-5 position-relative"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="shadow-sm rounded-1 takreeban-bg p-3">
                <h6 className="mb-0 home-sec-2-box-h5">Info</h6>
                <div className="d-flex flex-column justify-content-center gap-3 mt-4">
                  {data_no_1.map((item) => {
                    return (
                      <div
                        key={item.id}
                        className="d-flex align-items-start gap-3"
                      >
                        <p
                          className="mb-o fw-semibold"
                          style={{ fontSize: "13.5px", width: "60px" }}
                        >
                          {item.type}
                        </p>
                        <p
                          className="mb-0"
                          style={{ fontSize: "13.5px", color: "#878a99" }}
                        >
                          {item.value}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="shadow-sm rounded-1 takreeban-bg p-3 d-flex flex-column gap-4 justify-content-center">
                <h6 className="mb-0 home-sec-2-box-h5">Portfolio</h6>
                <div className="d-flex gap-2">
                  <div  className="rounded-circle p-2 home-bg d-flex align-items-center justify-content-center">
                    <FaGithub />
                  </div>
                  <div
                    className="rounded-circle p-2 d-flex align-items-center justify-content-center"
                    style={{ background: "#405189" }}
                  >
                    <RiGlobalFill color="white" />
                  </div>
                  <div
                    className="rounded-circle p-2 d-flex align-items-center justify-content-center"
                    style={{ background: "#0ab39c" }}
                  >
                    <FaDribbble color="white" />
                  </div>
                  <div
                    className="rounded-circle p-2 d-flex align-items-center justify-content-center"
                    style={{ background: "#f06548" }}
                  >
                    <FaPinterest color="white" />
                  </div>
                </div>
              </div>
              <div className="shadow-sm rounded-1 takreeban-bg p-3 d-flex flex-column gap-4 justify-content-center">
                <h6 className="mb-0 home-sec-2-box-h5">Skills</h6>
                <div className="d-flex gap-2 flex-wrap">
                  {skills_data.map((item) => {
                    return (
                      <div
                        key={item.id}
                        className="rounded-1 balance-item d-flex align-items-center justify-content-center fw-semibold"
                        style={{
                          color: "#455189",
                          fontSize: "11.5px",
                          padding: "2px 7px",
                        }}
                      >
                        {item.skill}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="shadow-sm rounded-1 takreeban-bg p-3">
                <div
                  className="d-flex align-items-center justify-content-between"
                  style={{ marginBottom: "35px" }}
                >
                  <h6 className="home-sec-2-box-h5 mb-0">Suggestion</h6>
                  <HiOutlineDotsVertical color="#465189" />
                </div>
                <div className="d-flex flex-column justify-content-center gap-4 pb-3">
                  {suggestion_data.map((item) => {
                    return (
                      <div
                        key={item.id}
                        className="d-flex align-items-center justify-content-between"
                      >
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={item.img}
                            width={33}
                            className="rounded-circle"
                            alt=""
                          />
                          <div className="d-flex flex-column justify-content-center gap-1">
                            <p
                              className="mb-0 home-sec-2-box-h5"
                              style={{ fontSize: "14px", fontWeight: "401" }}
                            >
                              {item.name}
                            </p>
                            <p
                              className="mb-0"
                              style={{ fontSize: "13px", color: "#878aa6" }}
                            >
                              {item.passion}
                            </p>
                          </div>
                        </div>
                        <div className="d-flex align-items-center justify-content-center rounded-1 p-2 qurnlv">
                          <LuUserRoundPlus />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="shadow-sm rounded-1 takreeban-bg p-3">
                <div
                  className="d-flex align-items-center justify-content-between"
                  style={{ marginBottom: "35px" }}
                >
                  <h6 className="home-sec-2-box-h5 mb-0">Popular Post</h6>
                  <HiOutlineDotsVertical color="#465189" />
                </div>
                <div className="d-flex flex-column justify-content-center gap-4">
                  {popular_post_data.map((item) => {
                    return (
                      <div
                        key={item.id}
                        className="d-flex align-items-center gap-3"
                      >
                        <img
                          src={item.img}
                          width={74}
                          className="rounded-1 flex-shrink-0"
                          alt=""
                        />

                        <div className="flex-grow-1" style={{ minWidth: 0 }}>
                          <p
                            className="mb-0 home-sec-2-box-h5"
                            style={{
                              fontSize: "14px",
                              fontWeight: 401,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              width: "100%",
                            }}
                          >
                            {item.post_text}
                          </p>

                          <p
                            className="mb-0 mt-1"
                            style={{ fontSize: "13px", color: "#878aa6" }}
                          >
                            {item.date}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="d-flex flex-column gap-4 aoiurnva9vn">
              <div className="shadow-sm rounded-1 p-3 takreeban-bg">
                <h6 className="home-sec-2-box-h5 mb-3">About</h6>
                <p style={{ fontSize: "13px" }}>
                  Hi I'm Anna Adame, It will be as simple as Occidental; in
                  fact, it will be Occidental. To an English person, it will
                  seem like simplified English, as a skeptical Cambridge friend
                  of mine told me what Occidental is European languages are
                  members of the same family.
                </p>
                <p style={{ fontSize: "13px" }}>
                  You always want to make sure that your fonts work well
                  together and try to limit the number of fonts you use to three
                  or less. Experiment and play around with the fonts that you
                  already have in the software you’re working with reputable
                  font websites. This may be the most commonly encountered tip I
                  received from the designers I spoke with. They highly
                  encourage that you use different fonts in one design, but do
                  not over-exaggerate and go overboard.
                </p>
                <div className="d-flex flex-wrap mt-5 aurfauamvaafaj">
                  <div className="d-flex algin-items-center gap-3">
                    <div
                      className="d-flex justify-content-center mt-1 align-items-center px-2 home-bg rounded-circle"
                      style={{
                        fontSize: "15px",
                        color: "#405189",
                        height: "34px",
                      }}
                    >
                      <FaUserTie />
                    </div>
                    <div>
                      <p className="mb-0" style={{ fontSize: "13px" }}>
                        Designation :
                      </p>
                      <p
                        className="mb-0 mt-1 r-c-4"
                        style={{ fontSize: "12.8px", fontWeight: "401" }}
                      >
                        Lead Designer / Developer
                      </p>
                    </div>
                  </div>
                  <div className="d-flex algin-items-center gap-3">
                    <div
                      className="d-flex justify-content-center mt-1 align-items-center px-2 home-bg rounded-circle"
                      style={{
                        fontSize: "15px",
                        color: "#405189",
                        height: "34px",
                      }}
                    >
                      <FiGlobe />
                    </div>
                    <div>
                      <p className="mb-0" style={{ fontSize: "13px" }}>
                        Website :
                      </p>
                      <p
                        className="mb-0 mt-1 vaurngaj fw-semibold"
                        style={{ fontSize: "13px" }}
                      >
                        www.velzon.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="shadow-sm rounded-1 py-3 takreeban-bg"
                style={{ height: "100%" }}
              >
                <div className="d-flex flex-wrap justify-content-between align-items-center border-e9ebec px-3">
                  <h6 className="home-sec-2-box-h5 mb-3">Recent Activity</h6>
                  <div className="d-flex">
                    <p
                      className={`mb-0 auaq835 ${todayChat ? "autyat97" : ""}`}
                      onClick={() => {
                        setWeekChat(false);
                        setMonthlyChat(false);
                        setTodayChat(true);
                      }}
                    >
                      Today
                    </p>
                    <p
                      className={`mb-0 auaq835 ${weeklyChat ? "autyat97" : ""}`}
                      onClick={() => {
                        setWeekChat(true);
                        setMonthlyChat(false);
                        setTodayChat(false);
                      }}
                    >
                      Weekly
                    </p>
                    <p
                      className={`mb-0 auaq835 ${
                        monthlyChat ? "autyat97" : ""
                      }`}
                      onClick={() => {
                        setWeekChat(false);
                        setMonthlyChat(true);
                        setTodayChat(false);
                      }}
                    >
                      Monthly
                    </p>
                  </div>
                </div>

                <div className={`${todayChat ? "d-block" : "d-none"} px-4`}>
                  <AccordionToday />
                </div>
                <div className={`${weeklyChat ? "d-block" : "d-none"} px-4`}>
                  <AccordionWeekly />
                </div>
                <div className={`${monthlyChat ? "d-block" : "d-none"} px-4`}>
                  <AccordionMonthly />
                </div>
              </div>
              <div className="rounded-1 shadow-sm takreeban-bg p-3">
                <div className="d-flex align-items-center justify-content-between">
                  <h6 className="mb-0 home-sec-2-box-h5">Projects</h6>
                  <div className="d-flex gap-2">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-1"
                      style={{ background: "#405189", padding: "2px" }}
                    >
                      <MdKeyboardArrowLeft color="white" size={22} />
                    </div>
                    <div
                      className="d-flex align-items-center justify-content-center rounded-1"
                      style={{ background: "#405189", padding: "2px" }}
                    >
                      <MdOutlineKeyboardArrowRight color="white" size={22} />
                    </div>
                  </div>
                </div>
                <div className="d-flex gap-4 pt-3">
                  <Profile_ProjectCard />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`${activities ? "d-block" : "d-none"}`}>
          <div className="rounded-1 shadow-sm p-3 takreeban-bg">
            <h6 className="home-sec-2-box-h5">Activities</h6>
            <Pages_Profile_Activities />
          </div>
        </div>
        <div className={`${projects ? "d-block" : "d-none"}`}>
          <div className="rounded-1 shadow-sm p-3 takreeban-bg">
            <Profile_Project_Part/>
            <div className="d-flex justify-content-center pt-4 gap-2" style={{fontSize:"13px"}}>
              <button className="rounded-1 takreeban-bg location-heading-parent home-sec-2-box-h5" style={{padding:"4px 11px"}}><MdKeyboardArrowLeft/></button>
              <button className="rounded-1 takreeban-bg location-heading-parent home-sec-2-box-h5 text-white atoyajfali" style={{padding:"4px 11px",}}>1</button>
              <button className="rounded-1 takreeban-bg location-heading-parent home-sec-2-box-h5" style={{padding:"4px 11px"}}>2</button>
              <button className="rounded-1 takreeban-bg location-heading-parent home-sec-2-box-h5" style={{padding:"4px 11px"}}>3</button>
              <button className="rounded-1 takreeban-bg location-heading-parent home-sec-2-box-h5" style={{padding:"4px 11px"}}>4</button>
              <button className="rounded-1 takreeban-bg location-heading-parent home-sec-2-box-h5" style={{padding:"4px 11px"}}>5</button>
              <button className="rounded-1 takreeban-bg location-heading-parent home-sec-2-box-h5" style={{padding:"4px 11px"}}><MdKeyboardArrowRight/></button>
            </div>
          </div>
        </div>
        <div className={`${documets? "d-block" : "d-none"}`}>
          <ProfileDocument/>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Pages_Profile;
