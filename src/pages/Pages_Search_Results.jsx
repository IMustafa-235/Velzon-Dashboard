import React, { useEffect, useContext, useState } from "react";
import { LayoutChangeContext } from "../context/LayoutChange";
import Topbar from "../components/Topbar";
import { IoMic, IoSettingsOutline } from "react-icons/io5";
import { IoIosList, IoMdSearch } from "react-icons/io";
import { RxCross1 } from "react-icons/rx";
import { LuSearch } from "react-icons/lu";
import {
  FaRegCalendarMinus,
  FaRegImage,
  FaRegUser,
  FaUser,
} from "react-icons/fa";
import { MdOutlineOndemandVideo, } from "react-icons/md";
import { BiLike, BiSolidLike } from "react-icons/bi";
import {
    RiQuestionAnswerFill,
  RiQuestionAnswerLine,
} from "react-icons/ri";
import news_1 from "./../assets/chatimg_1.jpg";
import news_2 from "./../assets/chatimg_2.jpg";
import news_3 from "./../assets/gh_1.jpg";
import news_4 from "./../assets/pp_1.jpg";
import news_5 from "./../assets/pp_2.jpg";
import news_6 from "./../assets/pp_3.jpg";
import news_7 from "./../assets/gh_2.jpg";
import news_8 from "./../assets/gh4.jpg";
import news_9 from "./../assets/gh.jpg";
import news_10 from "./../assets/fap3.jpg";
import news_11 from "./../assets/fap2.jpg";
import news_12 from "./../assets/fap.jpg";
import { Fancybox } from "@fancyapps/ui/dist/fancybox/";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import PaginationBtns from "../components/PaginationBtns";
import PagesSearchResultsImage from "../components/PagesSearchResultsImage";
const Pages_Search_Results = () => {
  const { layout } = useContext(LayoutChangeContext);
  const [allResults, setAllResults] = useState(true);
  const [images, setImages] = useState(false);
  const [news, setNews] = useState(false);
  const [videos, setVideos] = useState(false);
  const [inputValue, setinputValue] = useState("Admin Dashboard")
  const news_data = [
    {
      id: 1,
      img: news_1,
      type: "Business",
      text: "A mix of friends and strangers heading off to find an adventure",
      user: "James Ballard",
      date: "23 Nov, 2021",
    },
    {
      id: 2,
      img: news_2,
      type: "Development",
      text: "How to get creative in your work ?",
      user: "Ruby Griffin",
      date: "23 Nov, 2021",
    },
    {
      id: 3,
      img: news_3,
      type: "Fashion",
      text: "How to become a best sale marketer in a year!",
      user: "Elwood Arter",
      date: "23 Nov, 2021",
    },
    {
      id: 4,
      img: news_4,
      type: "Product",
      text: "Manage white space in responsive layouts ?",
      user: "Nancy Martino",
      date: "23 Nov, 2021",
    },
    {
      id: 5,
      img: news_5,
      type: "Business",
      text: "Stack designer Olivia Murphy offers freelancing advice",
      user: "Erica Kernan",
      date: "11 Nov, 2021",
    },
    {
      id: 6,
      img: news_6,
      type: "Design",
      text: "A day in the of a professional fashion designer",
      user: "Jason McQuaid",
      date: "14 Nov, 2021",
    },
    {
      id: 7,
      img: news_7,
      type: "Design",
      text: "Design your apps in your own way",
      user: "Henry Baird",
      date: "19 Nov, 2021",
    },
    {
      id: 8,
      img: news_8,
      type: "Development",
      text: "How apps is changing the IT world",
      user: "Elwood Arter",
      date: "10 Aug, 2021",
    },
  ];
  const all_results_data = [
    {
      id: 1,
      title: "Velzon - Responsive Bootstrap 5 Admin Dashboard",
      link: "https://themesbrand.com/velzon/index.html",
      text: "Velzon admin is super flexible, powerful, clean, modern & responsive admin template based on bootstrap 5 stable with unlimited possibilities. You can simply change to any layout or mode by changing a couple of lines of code. You can start small and large projects or update design in your existing project using Velzon it is very quick and easy as it is beautiful, adroit, and delivers the ultimate user experience.",
      likes: "10",
      comment: "8",
      like_icon: <BiLike size={15} />,
      comment_icon: <RiQuestionAnswerLine size={15} />,
      user_icon: <FaRegUser size={13} />,
      brand: "Themesbrand",
    },
    {
      id: 2,
      si: "Showing results Images",
      allImages: [news_1, news_3, news_4, news_2, news_5],
    },
    {
        id: 3,
        title: "Skote - Admin & Dashboard Template by Themesbrand",
        link: "https://themesbrand.com/skote/",
        text: "Skote is an admin dashboard template that is a beautifully crafted, clean & minimal designed admin template with Dark, Light Layouts with RTL options. You can build any type of web application like Saas based interface, eCommerce, Crypto, CRM, CMS, Project management apps, Admin Panels, etc.",
        likes: "485",
        comment: "167",
        like_icon: <BiLike size={15} />,
        comment_icon: <RiQuestionAnswerLine size={15} />,
        user_icon: <FaRegUser size={13} />,
        brand: "Themesbrand",
      },
    {
        id: 4,
        title: "Minia - React Js Admin & Dashboard Template",
        link: "https://themesbrand.com/minia/react/",
        text: "Minia react is a simple and beautiful admin template built with Bootstrap ^5.1.3. It has 5+ different layouts and 3 modes ( Dark, Light & RTL ) which are managed by SCSS only. You can simply change to any layouts or mode by changing a couple of lines code.",
        likes: "69",
        comment: "43",
        like_icon: <BiLike size={15} />,
        comment_icon: <RiQuestionAnswerLine size={15} />,
        user_icon: <FaRegUser size={13} />,
        brand: "Themesbrand",
      },
    {
        id: 5,
        title: "Doson - Angular Admin & Dashboard Template by Themesbrand",
        link: "https://themesbrand.com/dason/angular/",
        text: "Dason is a simple and beautiful admin template built with Bootstrap ^5.1.3. It has 5+ different layouts and 3 modes ( Dark, Light & RTL ) which are managed by SCSS only. You can simply change to any layouts or mode by changing a couple of lines code.",
        likes: "102",
        comment: "36",
        like_icon: <BiLike size={15} />,
        comment_icon: <RiQuestionAnswerLine size={15} />,
        user_icon: <FaRegUser size={13} />,
        brand: "Themesbrand",
      },
  ];
  const image_data = [
    {
        id:1,
        img: news_1,
        name: "Ron Mackie",
        text: "Glasses and laptop from above"
    },
    {
        id:2,
        img: news_2,
        name: "Nancy Martino",
        text: "Working at a coffee shop"
    },
    {
        id:3,
        img: news_3,
        name: "Elwood Arter",
        text: "Photo was taken on Beach"
    },
    {
        id:4,
        img: news_4,
        name: "Jason McQuaid",
        text: "Drawing a sketch",
    },
    {
        id:5,
        img: news_5,
        name: "Henry Baird",
        text: "Working from home little spot",
    },
    {
        id:6,
        img: news_6,
        name:"Erica Kernan",
        text: "Project Discussion with team",
    },
    {
        id:7,
        img: news_7,
        name: "Erica Kernan",
        text: "Sunrise above a beach",
    },
    {
        id:8,
        img: news_8,
        name: "Ruby Griffin",
        text: "Glasses and laptop from above"
    },
    {
        id:9,
        img: news_9,
        name: "Ron Mackie",
        text: "Dramatic clouds at the Golden Gate Bridge"
    },
    {
        id:10,
        img: news_10,
        name: "Henry Baird",
        text: "Fun day at the Hill Station"
    },
    {
        id:11,
        img: news_11,
        name: "Nancy Martino",
        text: "Cycling in the countryside"
    },
    {
        id:12,
        img: news_12,
        name: "Erica Kernan",
        text: "A mix of freinds and strangers heading off to find an adventure"
    },
  ]
  const videos_data = [
    {
        id: 1,
        title: "Admin dashboard templates - Material Design for Velzon",
        link: "https://themesbrand.com/velzon/index.html",
        video: <iframe className="rounded-1 video18jfaj" width="300" height="160" src="https://www.youtube.com/embed/GfSZtaoc5bw?si=G_U4V69fnX-6ADhb" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>,
        likes: "335",
        comment: "102",
        like_icon: <BiLike size={15} />,
        comment_icon: <RiQuestionAnswerLine size={15} />,
        user_icon: <FaRegUser size={13} />,
        brand: "Themesbrand",
    },
    {
        id: 2,
        title: "Create Responsive Admin Dashboard using Html CSS",
        link: "https://themesbrand.com/velzon/index.html",
        video:<iframe className="video18jfaj rounded-1" width="300" height="160" src="https://www.youtube.com/embed/Z-fV2lGKnnU?si=33-9LNHzHuYRo4fd" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>,
        likes: "485",
        comment: "167",
        like_icon: <BiLike size={15} />,
        comment_icon: <RiQuestionAnswerLine size={15} />,
        user_icon: <FaRegUser size={13} />,
        brand: "Themesbrand",
    },
    {
        id: 3,
        title: "Velzon - The Most Popular Bootstrap 5 HTML, Angular & React Js Admin",
        link: "https://themesbrand.com/velzon/index.html",
        video:<iframe className="rounded-1 video18jfaj" width="300" height="160" src="https://www.youtube.com/embed/2RZQN_ko0iU?si=a5mQqXnbxrCrPVBl" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>,
        likes: "122",
        comment: "51",
        like_icon: <BiLike size={15} />,
        comment_icon: <RiQuestionAnswerLine size={15} />,
        user_icon: <FaRegUser size={13} />,
        brand: "Themesbrand",
    },
  ]

  useEffect(() => {
    Fancybox.bind("[data-fancybox]", {
      Toolbar: {
        display: ["zoom", "slideshow", "fullscreen", "thumbs", "close"],
      },
    });

    return () => {
      Fancybox.unbind("[data-fancybox]");
      Fancybox.close();
    };
  }, []);

  return (
    <div className="analytics-main-bg">
      <div
        className="offcanvas offcanvas-top takreeban-bg"
        tabIndex="-1"
        id="offcanvasTop"
        aria-labelledby="offcanvasTopLabel"
      >
        <div className="offcanvas-header">
          <button
            type="button"
            className="btn border-0 position-absolute ioyfanva"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          >
            <RxCross1 color="#7f7f7f" size={16} style={{ strokeWidth: 0.5 }} />
          </button>
        </div>
        <div className="offcanvas-body d-flex flex-column justify-content-center align-items-center">
          <IoMic className="mb-5" size={35} color="" />
          <h5 className=" home-sec-2-box-h5">
            Talk to me, what can I do for you?
          </h5>
        </div>
      </div>

      <div className={`${layout === "horizontal" ? "container" : ""}`}>
        <Topbar heading={"SEARCH RESULTS"} last={"Search Results"} />
        <div className="p-4">
          <div className="py-3 rounded-1 shadow-sm takreeban-bg">
            <div className="d-flex justify-content-center gap-2 px-3">
              <div className="uaiiuv8qjf d-flex justify-content-between align-items-center rounded-1 bg-f3f6f9 p-1 pe-3">
                <input
                  type="text"
                  className="yrugnvafj w-100 ja8ufanv bg-f3f6f9 px-3 py-2 rounded-1 border-0"
                  name=""
                  id=""
                  placeholder="Search here... "
                  style={{ fontSize: "15px" }}
                  value={inputValue}
                  onChange={(e)=>setinputValue(e.target.value)}
                />
                <IoMic
                  data-bs-toggle="offcanvas"
                  data-bs-target="#offcanvasTop"
                  aria-controls="offcanvasTop"
                  style={{ cursor: "pointer" }}
                  size={18}
                  color="#0ab3a8"
                />
              </div>
              <button
                className="rounded-1 text-white d-flex align-items-center border-0 justify-content-center gap-2"
                style={{ background: "#405189", padding: "10px 16px" }}
              >
                <IoMdSearch size={17} />
                Search
              </button>
            </div>
            <p className="home-sec-2-box-h5 text-center mt-3">
              <span className="fw-semibold">Showing results for</span>{" "}
              <em style={{ color: "#405189" }} className="font-weight-401">
                "Admin Dashboard"
              </em>
            </p>
            <div className="mt-4 d-flex justify-content-between align-items-center pe-2 flex-wrap border-e9ebec mb-2">
              <div className="d-flex flex-wrap">
                <div
                  className={`d-flex gap-2 align-items-center airjia98w-btns font-weight-401 fs-13 ${
                    allResults ? "aoiyfajvc" : ""
                  }`}
                  onClick={() => {
                    setAllResults(true);
                    setVideos(false);
                    setNews(false);
                    setImages(false);
                  }}
                >
                  <LuSearch size={13} color="#878a99" />
                  All Results
                </div>
                <div
                  className={`d-flex gap-2 align-items-center airjia98w-btns font-weight-401 fs-13 ${
                    images ? "aoiyfajvc" : ""
                  }`}
                  onClick={() => {
                    setAllResults(false);
                    setImages(true);
                    setNews(false);
                    setVideos(false);
                  }}
                >
                  <FaRegImage size={13} color="#878a99" />
                  Images
                </div>
                <div
                  className={`d-flex gap-2 align-items-center airjia98w-btns font-weight-401 fs-13 ${
                    news ? "aoiyfajvc" : ""
                  }`}
                  onClick={() => {
                    setAllResults(false);
                    setImages(false);
                    setNews(true);
                    setVideos(false);
                  }}
                >
                  <IoIosList size={13} color="#878a99" />
                  News
                </div>
                <div
                  className={`d-flex gap-2 align-items-center airjia98w-btns font-weight-401 fs-13 ${
                    videos ? "aoiyfajvc" : ""
                  }`}
                  onClick={() => {
                    setAllResults(false);
                    setImages(false);
                    setNews(false);
                    setVideos(true);
                  }}
                >
                  <MdOutlineOndemandVideo size={13} color="#878a99" />
                  Videos
                </div>
              </div>
              <div className="d-flex gap-2 align-items-center airjia98w-btns font-weight-401 fs-13">
                <IoSettingsOutline size={13} />
                Settings
              </div>
            </div>
            <div className="mt-2 px-4">
              <div className={`${allResults ? "d-block" : "d-none"}`}>
                <div className="d-flex flex-column justify-content-center">
                  {all_results_data.map((item) => {
                    return (
                      <div key={item.id} className="py-3 haiq843ja">
                        {item.id === 2 ? (
                          <p>{item.si}</p>
                        ) : (
                          <h6 className="mb-1" style={{ color: "#405189" }}>
                            {item.title}
                          </h6>
                        )}

                        <div className="d-flex align-items-center gap-2 flex-wrap">
                          {item.allImages && (
                            <div className="d-flex gap-2 flex-wrap">
                              {all_results_data[1].allImages
                                .slice(0, 3)
                                .map((img, index) => (
                                  <a
                                    key={index}
                                    href={img}
                                    data-fancybox="gallery"
                                  >
                                    <img
                                      src={img}
                                      alt=""
                                      width={90}
                                      className="rounded-1"
                                    />
                                  </a>
                                ))}
                            </div>
                          )}

                          {item.allImages?.length > 3 && (
                            <a
                              href={item.allImages[item.allImages.length - 1]}
                              data-fancybox="gallery"
                              className="position-relative"
                            >
                              <img
                                src={item.allImages[item.allImages.length - 1]}
                                alt=""
                                width={90}
                                className="rounded-1"
                              />

                              <div
                                className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center gap-2 rounded-1"
                                style={{
                                  background: "rgba(0,0,0,.60)",
                                  color: "#fff",
                                }}
                              >
                                <FaRegImage size={20} />
                                <span className="fs-13">
                                  99+
                                </span>
                              </div>
                            </a>
                          )}
                        </div>

                        <p style={{ color: "#0ab3b6" }} className="fs-13 mb-2">
                          {item.link}
                        </p>
                        <p className="mb-2 color-878a99 fs-13">{item.text}</p>
                        <div className="d-flex align-items-center gap-3">
                          <div
                            className="d-flex gap-1 align-items-center color-878a99"
                            style={{ fontSize: "14px" }}
                          >
                            {item.like_icon} {item.likes}
                          </div>
                          <div
                            className="d-flex gap-1 align-items-center color-878a99"
                            style={{ fontSize: "14px" }}
                          >
                            {item.comment_icon} {item.comment}
                          </div>
                          <div
                            className="d-flex gap-1 align-items-center color-878a99"
                            style={{ fontSize: "14px" }}
                          >
                            {item.user_icon} {item.brand}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <PaginationBtns/>
              </div>
              <div className={`${news ? "d-block" : "d-none"}`}>
                <div className="d-flex flex-wrap gap-4 mt-4">
                  {news_data.map((item) => {
                    return (
                      <div
                        key={item.id}
                        className="shadow-sm rounded-1 p-3 d-flex gap-3 akfjaf91o uatmavua8941"
                      >
                        <img
                          src={item.img}
                          className="rounded-1"
                          width={115}
                          height={78}
                          alt=""
                        />
                        <div className="d-flex flex-column justify-content-center gap-1">
                          <div
                            className={`rounded-1 font-weight-401 ${
                              item.type === "Product"
                                ? "parogress"
                                : item.type === "Fashion"
                                ? "jagera"
                                : item.type === "Design"
                                ? "oganga"
                                : item.type === "Business"
                                ? "dealwon-status"
                                : "introcall-status"
                            }`}
                            style={{
                              padding: "1px 7px",
                              width: "fit-content",
                              fontSize: "11.5px",
                            }}
                          >
                            {item.type}
                          </div>
                          <p
                            className="mb-0 font-weight-401"
                            style={{ color: "#405189" }}
                          >
                            {item.text}
                          </p>
                          <div className="d-flex align-items-center gap-3">
                            <div className="d-flex align-items-center gap-2">
                              <FaUser size={12} color="#0ab39c" />
                              <p className="mb-0 fs-13 revenue-text">
                                {item.name}
                              </p>
                            </div>
                            <div className="d-flex align-items-center gap-2">
                              <FaRegCalendarMinus size={12} color="#0ab39c" />
                              <p className="mb-0 fs-13 revenue-text">
                                {item.date}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <PaginationBtns/>
              </div>
              <div className={`${images? "d-block":"d-none"}`}>
                <PagesSearchResultsImage/>
                <div className="d-flex flex-wrap gap-4 mt-3">
                    {
                        image_data.map((item)=>{
                            return <div key={item.id} className="p-2 afinvjaaiufaf rounded-1 d-flex flex-column justify-content-center" style={{gap:"10px"}}>
                            <div className="position-relative">
                                <img src={item.img} className="img-fluid rounded-1" alt="" />
                                <h6 className="mb-0 position-absolute text-white uqoimc px-3">Glasses and laptop from above</h6>
                            </div>
                            <div className="d-flex justify-content-between align-items-center">
                                <p className="mb-0 fs-13"><span className="color-878a99 me-1">by</span>{item.name}</p>
                            <div className="d-flex gap-3 align-items-center">
                                <div className="d-flex align-items-center gap-2 fs-13 revenue-text">
                                    <BiSolidLike color="#878a99" /> 2.2k
                                </div>
                                <div className="d-flex align-items-center gap-2 fs-13 revenue-text">
                                    <RiQuestionAnswerFill color="#878a99" /> 1.3k
                                </div>
                            </div>
                            </div>
                        </div>
                        })
                    }
                </div>
                <PaginationBtns/>
              </div>
              <div className={`${videos? "d-block":"d-none"}`}>
                <div className="d-flex flex-column gap-4 mt-4">
                    {
                        videos_data.map((item)=>{
                            return  <div key={item.id} className="d-flex flex-column overflow-hidden  gap-3 justify-content-center">
                            <div>
                                <h6 className="mb-0" style={{color:"#405189"}}>{item.title}</h6>
                                <div 
                                
                                className="mb-0 mt-1 fs-13" style={{color:"#0ab39c", width:"100px"}}>
                                    <p>{item.link}</p>
                                </div>
                            </div>
                            <div className="d-flex gap-3 flex-column flex-md-row rounded-1 align-items-start">
                                <div>{item.video}
                                </div>
                                <div className="d-flex flex-column justify-content-center gap-2">
                                    <p className="mb-0 color-878a99 fs-13 haiq843ja pb-3">Velzon admin is super flexible, powerful, clean, modern & responsive admin template based on bootstrap 5 stable with unlimited possibilities. You can simply change to any layout or mode by changing a couple of lines of code. You can start small and large projects or update design in your existing project using Velzon it is very quick and easy as it is beautiful, adroit, and delivers the ultimate user experience.</p>
                                    <div className="d-flex align-items-center gap-3">
                              <div
                                className="d-flex gap-1 align-items-center color-878a99"
                                style={{ fontSize: "14px" }}
                              >
                                {item.like_icon} {item.likes}
                              </div>
                              <div
                                className="d-flex gap-1 align-items-center color-878a99"
                                style={{ fontSize: "14px" }}
                              >
                                {item.comment_icon} {item.comment}
                              </div>
                              <div
                                className="d-flex gap-1 align-items-center color-878a99"
                                style={{ fontSize: "14px" }}
                              >
                                {item.user_icon} {item.brand}
                              </div>
                            </div>
                                </div>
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
  );
};

export default Pages_Search_Results;
