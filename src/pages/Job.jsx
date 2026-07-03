import React, { useContext, useEffect, useState } from "react";
import { LayoutChangeContext } from "../context/LayoutChange";
import JobProgress from "../components/JobProgressBar";
import { FaArrowRight } from "react-icons/fa6";
import img_1 from "./../assets/fc_1.png";
import img_2 from "./../assets/fc_2.png";
import img_3 from "./../assets/fc_3.png";
import img_4 from "./../assets/fc_4.png";
import img_5 from "./../assets/fc_5.png";
import { GoLocation } from "react-icons/go";
import { FaFacebookF } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { FiGlobe } from "react-icons/fi";
import { FiTwitter } from "react-icons/fi";
import { RiArrowLeftLongLine } from "react-icons/ri";
import { RiArrowRightLongLine } from "react-icons/ri";
import { CountUp } from "use-count-up";
import Topbar from "../components/Topbar";
import ApplicationStatistic from "../components/ApplicationStatistic";
import { IoMdSearch } from "react-icons/io";
import img_6 from "./../assets/avatar-1.jpg";
import img_7 from "./../assets/chashme_wali_larki.jpg";
import img_8 from "./../assets/n_m_2.png";
import img_9 from "./../assets/n_m_4.png";
import img_10 from "./../assets/ula_1.jpg";
import img_11 from "./../assets/avatar-9.jpg";
import img_12 from "./../assets/sfaf.png";
import img_13 from "./../assets/chashme_wali_larki.jpg";
import img_14 from "./../assets/n_m_3.png";
import { RiGoogleLine } from "react-icons/ri";
import { RiLinkedinLine } from "react-icons/ri";
import { PiBasketball } from "react-icons/pi";
import { Tooltip } from "bootstrap";
import { FiGift } from "react-icons/fi";
import JobsTable from "./../components/JobsTable";
import { TbReportSearch } from "react-icons/tb";
import { Link } from "react-router-dom";
const Job = () => {
  const { layout } = useContext(LayoutChangeContext);
  const [popularCandidateName, setPopularCandidateName] =
    useState("Tonya Noble");
  const [popularCandidateProfession, setPopularCandidateProfession] =
    useState("Web Developer");
  const [popularCandidateImg, setPopularCandidateImg] = useState(img_10);
  const [searchQuery, setSearchQuery] = useState("");
  const jobs_data_no_1 = [
    {
      id: 1,
      text: "TOTAL JOBS",
      num: "36894",
      progress: 95,
      color: "#2cbba8",
    },
    {
      id: 2,
      text: "APPLY JOBS",
      num: "28410",
      progress: 97,
      color: "#2cbba8",
    },
    {
      id: 3,
      text: "NEW JOBS",
      num: "4305",
      progress: 80,
      color: "#2cbba8",
    },
    {
      id: 4,
      text: "INTERVIEW",
      num: "5021",
      progress: 89,
      color: "#ef7960",
    },
    {
      id: 5,
      text: "HIRED",
      num: "3948",
      progress: 64,
      color: "#2cbba8",
    },
    {
      id: 6,
      text: "REJECTED",
      num: "1340",
      progress: 20,
      color: "#ef7960",
    },
  ];
  const featured_companies_data = [
    {
      id: 1,
      img: img_1,
      name: "Force Medicines",
      location: "Cullera, Spain",
    },
    {
      id: 2,
      img: img_2,
      name: "Syntyce Solutions",
      location: "Mughairah, UAE",
    },
    {
      id: 3,
      img: img_3,
      name: "Moetic Fashion",
      location: "Mughairah, UAE",
    },
    {
      id: 4,
      img: img_4,
      name: "Meta4Systems",
      location: "Germany",
    },
    {
      id: 5,
      img: img_5,
      name: "Themesbrand",
      location: "Limestone, US",
    },
  ];
  const chart_data_no_1 = [
    {
      id: 1,
      number: "3,364",
      name: "New Applications",
    },
    {
      id: 2,
      number: "2,804",
      name: "Interview",
    },
    {
      id: 3,
      number: "2,402",
      name: "Hired",
    },
    {
      id: 4,
      number: "8k",
      name: "Total Applications",
    },
  ];
  const popular_condidates_data = [
    {
      id: 1,
      img: img_10,
      display_name: "Tonya Noble",
      user_name: "@tonya",
      profession: "Web Developer",
    },
    {
      id: 2,
      img: img_6,
      display_name: "Nicholas Ball",
      user_name: "@nicholas",
      profession: "Assistant / Store Keeper",
    },
    {
      id: 3,
      img: img_11,
      display_name: "Zynthia Marrow",
      user_name: "@zynthia",
      profession: "Full Stack Engineer",
    },
    {
      id: 4,
      img: img_8,
      display_name: "Cheryl Moore",
      user_name: "@Cheryl",
      profession: "Product Designer",
    },
    {
      id: 5,
      img: img_7,
      display_name: "Jennifer Bailey",
      user_name: "@Jennifer",
      profession: "Executive, HR Operations",
    },
    {
      id: 6,
      img: img_9,
      display_name: "Hadley Leonard",
      user_name: "@hadley",
      profession: "Full Stack Engineer",
    },
  ];
  useEffect(() => {
    const tooltipTriggerList = document.querySelectorAll(
      '[data-bs-toggle="tooltip"]'
    );

    [...tooltipTriggerList].forEach(
      (tooltipTriggerEl) => new Tooltip(tooltipTriggerEl)
    );
  }, []);

  const orders_data = [
    {
      id: "#VZ2112",
      img: img_6,
      name: "Nicholas Ball",
      product: "Assistant / Store Keeper",
      amount: "$109.00",
      vendor: "California, US",
      status: "Full Time",
      rating: "5.0",
      votes: "(245 Rating)",
    },
    {
      id: "#VZ2111",
      img: img_8,
      name: "Elizabeth Allen",
      product: "Education Training",
      amount: "$149.00",
      vendor: "Zuweihir, UAE",
      status: "Freelancer",
      rating: "4.5",
      votes: "(645 votes)",
    },
    {
      id: "#VZ2109",
      img: img_12,
      name: "Cassian Jenning",
      product: "Graphic Designer",
      amount: "$215.00",
      vendor: "Limestone, US",
      status: "Part Time",
      rating: "4.9",
      votes: "(89 votes)",
    },
    {
      id: "#VZ2108",
      img: img_13,
      name: "Scott Holt",
      product: "UI/UX Designer",
      amount: "$199.00",
      vendor: "Germany",
      status: "Part Time",
      rating: "4.3",
      votes: "(47 votes)",
    },
    {
      id: "#VZ2107",
      img: img_14,
      name: "Hadley Leonard",
      product: "React Developer",
      amount: "$330.00",
      vendor: "Mughairah, UAE",
      status: "Full Time",
      rating: "4.7",
      votes: "(161 votes)",
    },
    {
      id: "#VZ2107",
      img: img_10,
      name: "Harley Watkins",
      product: "Project Manager",
      amount: "$330.00",
      vendor: "Texanna, US",
      status: "Freelancer",
      rating: "4.7",
      votes: "(3.21k votes)",
    },
    {
      id: "#VZ2107",
      img: img_9,
      name: "Nadia Harding",
      product: "Web Designer",
      amount: "$330.00",
      vendor: "Pahoa, US",
      status: "Part Time",
      rating: "4.7",
      votes: "(2.93k votes)",
    },
    {
      id: "#VZ2107",
      img: img_11,
      name: "Jenson Carlson",
      product: "Product Director",
      amount: "$330.00",
      vendor: "Pahoa, US",
      status: "Full Time",
      rating: "4.7",
      votes: "(4.31k votes)",
    },
  ];

  const filter_candidates = popular_condidates_data.filter((candidate) => {
    return candidate.display_name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
  });

  return (
    <div className="analytics-main-bg">
      <div className={`${layout === "horizontal" ? "container" : ""}`}>
        <Topbar heading={"JOB DASHBOARD"} last={"Job Dashboard"} />
        <div className="d-flex flex-column flex-lg-row gap-4 py-4 px-4">
          <div className="ajf94j d-flex gap-4 flex-wrap">
            {jobs_data_no_1.map((item) => {
              return (
                <div
                  key={item.id}
                  className="ajfmvaairmf rounded-1 shadow-sm takreeban-bg d-flex align-items-center justify-content-between"
                >
                  <div className="d-flex flex-column justify-content-center gap-2 py-4 px-3 w-50 aurma0">
                    <p
                      className="mb-0"
                      style={{
                        color: "#8e939f",
                        fontSize: "13px",
                        fontWeight: "401",
                      }}
                    >
                      {item.text}
                    </p>
                    <p
                      className="mb-0 home-sec-2-box-h5 fw-semibold"
                      style={{ fontSize: "22px" }}
                    >
                      {item.num.startsWith("$") && "$"}

                      <CountUp
                        isCounting
                        end={parseInt(item.num.replace(/,/g, ""))}
                        duration={2.5}
                        formatter={(value) =>
                          Number(value.toFixed(0)).toLocaleString()
                        }
                      />

                      {item.num.includes("k") && "k"}
                      {item.num.includes("M") && "M"}
                      {item.num.includes("%") && "%"}
                    </p>
                  </div>
                  <div className="pe-3">
                    <JobProgress
                      progress={item.progress}
                      progress_color={item.color}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="takreeban-bg py-2 shadow-sm rounded-1 afj09u1mfa">
            <div className="d-flex align-items-center justify-content-between py-2 px-3 b-a pb-3">
              <p className="mb-0">Featured Companies</p>
              <button
                className="export-report-btn rounded-1"
                style={{ fontSize: "12px" }}
              >
                View All Companies <FaArrowRight size={10} className="ms-1" />
              </button>
            </div>
            <div className="overflow-x-auto products_scrollbar">
              <table className="table deal-status-table project-famjfa align-middle fafa101fka">
                <tbody>
                  {featured_companies_data.map((item) => {
                    return (
                      <tr key={item.id}>
                        <td
                          className="text-nowrap d-flex align-items-center gap-2 border-e9ebec"
                          style={{ fontSize: "13.5px" }}
                        >
                          <div
                            className={`d-flex align-items-center justify-content-center rounded-1 p-2 ${
                              item.name === "Syntyce Solutions"
                                ? "introcall-status"
                                : item.name === "Moetic Fashion"
                                ? "balance-item"
                                : item.name === "Force Medicines"
                                ? "aoifjavoa"
                                : "stuck-status"
                            }`}
                          >
                            <img
                              src={item.img}
                              width={16}
                              className="rounded-1"
                              alt=""
                            />
                          </div>
                          <p
                            className="mb-0 home-sec-2-box-h5 text-nowrap"
                            style={{ fontSize: "13px", fontWeight: "400" }}
                          >
                            {item.name}
                          </p>
                        </td>
                        <td>
                          <div
                            className="d-flex align-items-center"
                            style={{ gap: "6px" }}
                          >
                            <GoLocation size={12} color="#3e4d83" />
                            <p
                              className="mb-0 text-nowrap"
                              style={{ fontSize: "13px" }}
                            >
                              {item.location}
                            </p>
                          </div>
                        </td>
                        <td>
                          <div
                            className="d-flex align-items-center"
                            style={{ gap: "12px" }}
                          >
                            <FaFacebookF size={12} color="#3577f1" />
                            <MdOutlineMailOutline size={13} color="#f06548" />
                            <FiGlobe size={12} color="#405189" />
                            <FiTwitter size={12} color="#299cdb" />
                          </div>
                        </td>
                        <td>
                          <div className="d-flex align-items-center gap-1 afn1jfaa1ur text-nowrap">
                            <p className="mb-0" style={{ fontSize: "12.2px" }}>
                              View More
                            </p>
                            <FaArrowRight size={8} />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="px-3 d-flex justify-content-between align-items-center flex-column flex-lg-row gap-2 gap-lg-0">
              <p
                className="mb-0"
                style={{ color: "#8b8c99", fontSize: "13.5px" }}
              >
                Showing <span className="fw-semibold">4</span> of{" "}
                <span className="fw-semibold">25</span> Results
              </p>
              <div className="d-flex align-items-center gap-1">
                <button className="cart-pages-btn px-2 rounded-1">
                  <RiArrowLeftLongLine color="#878a99" size={13} />
                </button>
                <button className="cart-pages-btn px-2 rounded-1">1</button>
                <button
                  className="cart-pages-btn px-2 rounded-1"
                  style={{ backgroundColor: "#405189", color: "white" }}
                >
                  2
                </button>
                <button className="cart-pages-btn px-2 rounded-1">3</button>
                <button className="cart-pages-btn px-2 rounded-1">
                  <RiArrowRightLongLine color="#878a99" size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="d-flex px-4 flex-lg-row flex-column gap-4">
          <div className="takreeban-bg a951afkj1 rounded-2 h-100 shadow-sm">
            <div className="d-flex align-items-center justify-content-between p-3">
              <h6 className="mb-0 revenue-text">Applications Statistic</h6>
              <div className="d-flex gap-1">
                <p className="chart-top-boxes">ALL</p>
                <p className="chart-top-boxes">1M</p>
                <p className="chart-top-boxes">6M</p>
                <p className="chart-top-boxes-last">IY</p>
              </div>
            </div>
            <div className="chart-second-div-1">
              {chart_data_no_1.map((item) => (
                <div key={item.id} className="analytic-chart-second-div-item">
                  <p
                    className={`mb-0 chart-fkafma ${
                      item.number === "8k" ? "green-free-trail" : ""
                    }`}
                  >
                    {item.number}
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
            <ApplicationStatistic />
          </div>
          <div className="d-flex flex-column gap-4 jfak189rj">
            <div className="ajfvmao1ijf shadow-sm rounded-1 takreeban-bg py-3">
              <div className="d-flex align-items-center justify-content-between border-e9ebec px-3 pb-3">
                <h6 className="mb-0 source-chart-h6">Popular Candidates</h6>
                <Link
                  className="text-decoration-none"
                  to="/job-candidate-lists"
                >
                  <div
                    className="d-flex align-items-center gap-2"
                    style={{ fontSize: "13px", color: "#33416e" }}
                  >
                    <span>View All</span> <FaArrowRight size={10} />
                  </div>
                </Link>
              </div>
              <div className="d-flex flex-column flex-lg-row px-3">
                <div className="col-12 col-lg-6 asfjk19jfa pt-3">
                  <div className="pe-3">
                    <div className="nav-input-parent w-100 d-flex align-items-center rounded-1 ps-2">
                      <IoMdSearch size={18} className="nav-icons" />
                      <input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        type="text"
                        className="nav-input w-100 ps-2 pe-3 rounded-1 home-sec-2-box-h5"
                        style={{ paddingTop: "2px", paddingBottom: "7px" }}
                        placeholder="Search candidate"
                      />
                    </div>
                  </div>
                  <div className="auftqjsa pe-1 products_scrollbar">
                    <table>
                      <tbody>
                        {filter_candidates.map((item) => {
                          return (
                            <tr
                              key={item.id}
                              style={{ cursor: "pointer" }}
                              onClick={() => {
                                setPopularCandidateImg(item.img);
                                setPopularCandidateName(item.display_name);
                                setPopularCandidateProfession(item.profession);
                              }}
                            >
                              <td className="py-2">
                                <div className="d-flex align-items-center gap-2">
                                  <img
                                    src={item.img}
                                    width={25}
                                    className="rounded-circle"
                                    alt=""
                                  />
                                  <p
                                    className="mb-0 text-nowrap"
                                    style={{ fontSize: "13px" }}
                                  >
                                    <span>{item.display_name}</span>
                                    <span
                                      className="ms-1"
                                      style={{ color: "#878a99" }}
                                    >
                                      {item.user_name}
                                    </span>
                                  </p>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="col-12 col-lg-6 pt-3 d-flex flex-column justify-content-center align-items-center ps-3">
                  <img
                    src={popularCandidateImg}
                    width={70}
                    className="rounded-circle u1jfq mb-3"
                    alt=""
                  />
                  <p
                    className="home-sec-2-box-h5 mb-0"
                    style={{ fontWeight: "401" }}
                  >
                    {popularCandidateName}
                  </p>
                  <p
                    className="mb-0"
                    style={{ fontSize: "13px", color: "#878a99" }}
                  >
                    {popularCandidateProfession}
                  </p>
                  <div className="d-flex gap-2 mt-3">
                    <div
                      className="d-flex align-items-center jutify-content-center rounded-circle bg-f3f6f9"
                      type="button"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title="Google"
                      style={{ padding: "8px 9px", cursor: "pointer" }}
                    >
                      <RiGoogleLine size={13} />
                    </div>
                    <div
                      className="d-flex align-items-center jutify-content-center rounded-circle bg-f3f6f9"
                      type="button"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title="Linkedin"
                      style={{ padding: "8px 9px", cursor: "pointer" }}
                    >
                      <RiLinkedinLine size={13} />
                    </div>
                    <div
                      className="d-flex align-items-center jutify-content-center rounded-circle bg-f3f6f9"
                      type="button"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title="Dribble"
                      style={{ padding: "8px 9px", cursor: "pointer" }}
                    >
                      <PiBasketball size={13} />
                    </div>
                  </div>
                  <button className="d-flex align-items-center gap-2 rounded-1 add-task-btn w-100 justify-content-center align-items-center mt-3 py-2">
                    <span>+</span>
                    <span>Follow</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="py-3 d-flex flex-column gap-3 ajfanf49f rounded-1 shadow-sm px-3">
              <div className="d-flex align-items-center gap-3">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center fbdad4-bg"
                  style={{ padding: "16px 16px" }}
                >
                  <FiGift size={16} color="#f06548" />
                </div>
                <div className="d-flex flex-column justify-content-center gap-2">
                  <p
                    className="mb-0 home-sec-2-box-h5"
                    style={{ fontWeight: "401" }}
                  >
                    Invite your friends to Velzon
                  </p>
                  <p
                    className="mb-0"
                    style={{ fontSize: "13px", color: "#878a99" }}
                  >
                    Nor again is there anyone who loves or pursues or desires to
                    obtain pain of itself, because it is pain, but because
                    occasionally.
                  </p>
                </div>
              </div>
              <div className="d-flex justify-content-end">
                <button className="rounded-1 inv-freinds-btn">
                  Invite Freinds
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="p-4">
          <JobsTable />
        </div>
        <div className="pb-4 px-4">
          <div className="d-flex align-items-start flex-column flex-lg-row gap-4">
            <div className="apjfa81j takreeban-bg products_scrollbar pt-3 pb-2 rounded-2 shadow-sm">
              <div className="d-flex align-items-center justify-content-between px-2 px-lg-3">
                <h6 className="mb-0 recent-orders-h6">Recent Orders</h6>

                <button className="recent-order-report-btn">
                  <TbReportSearch /> Generate Report
                </button>
              </div>
              <div className="table-responsive mt-3">
                <table className="table recent-orders-table align-middle mb-0">
                  <thead className="order-table-head">
                    <tr>
                      <th
                        className="fw-semibold"
                        style={{ fontSize: "13.5px" }}
                      >
                        ID
                      </th>
                      <th
                        className="text-nowrap fw-semibold"
                        style={{ fontSize: "13.5px" }}
                      >
                        Candidate Name
                      </th>
                      <th
                        className="fw-semibold"
                        style={{ fontSize: "13.5px" }}
                      >
                        Designation
                      </th>
                      <th
                        className="fw-semibold"
                        style={{ fontSize: "13.5px" }}
                      >
                        Rate/hr
                      </th>
                      <th
                        className="fw-semibold"
                        style={{ fontSize: "13.5px" }}
                      >
                        Location
                      </th>
                      <th
                        className="fw-semibold"
                        style={{ fontSize: "13.5px" }}
                      >
                        Type
                      </th>
                      <th
                        className="fw-semibold"
                        style={{ fontSize: "13.5px" }}
                      >
                        Rating
                      </th>
                    </tr>
                  </thead>

                  <tbody className="tableBody">
                    {orders_data.map((item) => {
                      return (
                        <tr key={item.id}>
                          <td className="order-id">{item.id}</td>

                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <img
                                width={35}
                                height={35}
                                style={{
                                  borderRadius: "50%",
                                  objectFit: "cover",
                                }}
                                src={item.img}
                                alt=""
                              />

                              <p className="mb-0 recent-order-names">
                                {item.name}
                              </p>
                            </div>
                          </td>

                          <td className="recent-order-names">{item.product}</td>

                          <td
                            className="amount-text"
                            style={{ color: "#0ab3a9" }}
                          >
                            {item.amount}
                          </td>

                          <td className="recent-order-names">{item.vendor}</td>

                          <td>
                            <span
                              className={`status-badge ${
                                item.status === "Full Time"
                                  ? "fkpajf"
                                  : item.status === "Freelancer"
                                  ? "blueueui"
                                  : "oganga"
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>

                          <td className="rating-text recent-order-names fw-semibold">
                            {item.rating}{" "}
                            <span
                              style={{ color: "#92a0a9", fontSize: "11.5px" }}
                            >
                              {item.votes}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="takreeban-bg ajf921jfa rounded-2 shadow-sm">
              <div className="py-3 px-3 d-flex align-items-center justify-content-between location-heading-parent">
                <h6 className="mb-0 sales-h6">Sales by Locations</h6>
                <button className="export-report-btn rounded-1">
                  Export Report
                </button>
              </div>
              <div className="afjiamajaf91rj px-2 d-none d-lg-block"></div>
              <div className="mt-3 d-flex flex-column justify-content-center gap-3 pb-3">
                <div className="d-flex flex-column justify-content-center gap-2 px-3">
                  <div className="d-flex align-items-center justify-content-between map-text">
                    <p className="mb-0" style={{ fontSize: "14px" }}>
                      Canada
                    </p>
                    <p className="mb-0" style={{ fontSize: "14px" }}>
                      75%
                    </p>
                  </div>

                  <div className="prorgress rounded-3">
                    <div
                      className="progress-bar progress-bar-striped bg-primary"
                      role="progressbar"
                      style={{ width: "75%" }}
                      aria-valuenow="75"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
                <div className="d-flex flex-column justify-content-center gap-2 px-3">
                  <div className="d-flex align-items-center justify-content-between map-text">
                    <p className="mb-0" style={{ fontSize: "14px" }}>
                      Greenland
                    </p>
                    <p className="mb-0" style={{ fontSize: "14px" }}>
                      47%
                    </p>
                  </div>

                  <div className="prorgress rounded-3">
                    <div
                      className="progress-bar progress-bar-striped bg-primary"
                      role="progressbar"
                      style={{ width: "47%" }}
                      aria-valuenow="47"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
                <div className="d-flex flex-column justify-content-center gap-2 px-3">
                  <div className="d-flex align-items-center justify-content-between map-text">
                    <p className="mb-0" style={{ fontSize: "14px" }}>
                      Russia
                    </p>
                    <p className="mb-0" style={{ fontSize: "14px" }}>
                      82%
                    </p>
                  </div>

                  <div className="prorgress rounded-3">
                    <div
                      className="progress-bar progress-bar-striped bg-primary"
                      role="progressbar"
                      style={{ width: "82%" }}
                      aria-valuenow="82"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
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

export default Job;
