import React, { useState, useEffect, useContext } from "react";
import { LayoutChangeContext } from "../context/LayoutChange";
import Topbar from "../components/Topbar";
import { IoMdArrowDropdown } from "react-icons/io";
import { FaCheck } from "react-icons/fa6";
import { RxCross1 } from "react-icons/rx";
import { BiMedal } from "react-icons/bi";
import { TbStack2 } from "react-icons/tb";

const Pages_Pricing = () => {
  const { layout } = useContext(LayoutChangeContext);
  const [monthlyData, setMonthlyData] = useState(true);
  const [AnnuallyData, setAnnuallyData] = useState(false);
  const monthly_data = [
    {
      id: 1,
      type: "Starter",
      amount: "$19",
      time_limit: "/Month",
      para: "The perfect way to get started and get used to our tools.",

      facilities: [
        { bold: "3", text: "Projects", status: true },
        { bold: "299", text: "Customers", status: true },
        { bold: "", text: "Scalable Bandwidth", status: true },
        { bold: "5", text: "FTP Login", status: true },
        { bold: "24/7", text: "Support", status: false },
        { bold: "Unlimited", text: "Storage", status: false },
        { bold: "", text: "Domain", status: false },
      ],
      cut_amount: "$228",
      annual_amount: "$171",
      annual_time: "/Year",
      btn: "Your Current Plan",
    },

    {
      id: 2,
      type: "Professional",
      amount: "$29",
      time_limit: "/Month",
      para: "Excellent for scalling teams to build culture. Special plan for professional business.",

      facilities: [
        { bold: "8", text: "Projects", status: true },
        { bold: "449", text: "Customers", status: true },
        { bold: "", text: "Scalable Bandwidth", status: true },
        { bold: "7", text: "FTP Login", status: true },
        { bold: "24/7", text: "Support", status: true },
        { bold: "Unlimited", text: "Storage", status: false },
        { bold: "", text: "Domain", status: false },
      ],
      cut_amount: "$348",
      annual_amount: "$261",
      annual_time: "/Year",
      btn: "Change Plan",
    },

    {
      id: 3,
      type: "Enterprise",
      amount: "$39",
      time_limit: "/Month",
      para: "This plan is for those who have a team alredy and running a large business.",

      facilities: [
        { bold: "15", text: "Projects", status: true },
        { bold: "Unlimited", text: "Customers", status: true },
        { bold: "", text: "Scalable Bandwidth", status: true },
        { bold: "12", text: "FTP Login", status: true },
        { bold: "24/7", text: "Support", status: true },
        { bold: "35GB", text: "Storage", status: true },
        { bold: "", text: "Domain", status: false },
      ],
      cut_amount: "$468",
      annual_amount: "$351",
      annual_time: "/Year",
      btn: "Change Plan",
      popular: "Popular",
    },

    {
      id: 4,
      type: "Unlimited",
      amount: "$49",
      time_limit: "/Month",
      para: "For most businesses that want to optimize web queries.",

      facilities: [
        { bold: "Unlimited", text: "Projects", status: true },
        { bold: "Unlimited", text: "Customers", status: true },
        { bold: "", text: "Scalable Bandwidth", status: true },
        { bold: "Unlimited", text: "FTP Login", status: true },
        { bold: "24/7", text: "Support", status: true },
        { bold: "Unlimited", text: "Storage", status: true },
        { bold: "", text: "Domain", status: true },
      ],
      cut_amount: "$588",
      annual_amount: "$441",
      annual_time: "/Year",
      btn: "Change Plan",
    },
  ];
  const plan_data = [
    {
      id: 1,
      type: "Starter",
      amount: "19",
      time_limit: "/Month",
      para: "The perfect way to get started and get used to our tools.",

      facilities: [
        { bold: "3", text: "Upto Projects", status: true },
        { bold: "299", text: "Customers", status: true },
        { bold: "", text: "Scalable Bandwidth", status: true },
        { bold: "5", text: "FTP Login", status: true },
        { bold: "24/7", text: "Support", status: false },
        { bold: "Unlimited", text: "Storage", status: false },
        { bold: "", text: "Domain", status: false },
      ],
      btn: "Sign up free",
    },
    {
      id: 3,
      type: "Enterprise",
      amount: "29",
      time_limit: "/Month",
      icon: <BiMedal color="#405189" size={20} />,
      para: "This plan is for those who have a team alredy and running a large business.",

      facilities: [
        { bold: "15", text: "Upto Projects", status: true },
        { bold: "Unlimited", text: "Customers", status: true },
        { bold: "", text: "Scalable Bandwidth", status: true },
        { bold: "12", text: "FTP Login", status: true },
        { bold: "24/7", text: "Support", status: true },
        { bold: "35GB", text: "Storage", status: false },
        { bold: "", text: "Domain", status: false },
      ],
      btn: "Get started",
      popular: "Popular",
    },

    {
      id: 4,
      type: "Unlimited",
      amount: "39",
      time_limit: "/Month",
      icon: <TbStack2 color="#405189" size={20} />,
      para: "For most businesses that want to optimize web queries.",

      facilities: [
        { bold: "Unlimited", text: "Projects", status: true },
        { bold: "Unlimited", text: "Customers", status: true },
        { bold: "", text: "Scalable Bandwidth", status: true },
        { bold: "Unlimited", text: "FTP Login", status: true },
        { bold: "24/7", text: "Support", status: true },
        { bold: "Unlimited", text: "Storage", status: true },
        { bold: "", text: "Domain", status: true },
      ],
      btn: "Get started",
    },
  ];
  const simple_pricing_plan_data = [
    {
      id: 1,
      plan: "Starter",
      amount: "22",
      users: "1",
      storage: "01 GB",
      domain: "No",
      support: "No",
    },
    {
      id: 2,
      plan: "Professional",
      amount: "29",
      users: "3",
      storage: "10 GB",
      domain: "Yes",
      support: "No",
    },
    {
      id: 3,
      plan: "Enterprise",
      amount: "39",
      users: "3",
      storage: "20 GB",
      domain: "Yes",
      support: "Yes",
    },
    {
      id: 4,
      plan: "Unlimited",
      amount: "49",
      users: "5",
      storage: "40 GB",
      domain: "Yes",
      support: "Yes",
    },
  ];
  return (
    <div className="analytics-main-bg">
      <div className={`${layout === "horizontal" ? "container" : ""}`}>
        <Topbar heading={"PRICING"} last={"Pricing"} />
        <h4 className="text-center fw-semibold home-sec-2-box-h5 pt-5">
          Plans & Pricing
        </h4>
        <p
          className="mt-1 text-center mb-4 px-4"
          style={{ color: "#878a99", fontSize: "15px" }}
        >
          Simple pricing. No hidden fees. Advanced features for you business.
        </p>
        <div className="d-flex justify-content-center">
          <div
            className="position-relative"
            onClick={() => {
              setAnnuallyData(false);
              setMonthlyData(true);
            }}
          >
            <button
              className={`plans-pricing-btns rounded-1 ${
                monthlyData ? "pricing-datas" : ""
              }`}
            >
              Monthly
            </button>
            <IoMdArrowDropdown
              className={`down-arrow ${monthlyData ? "d-block" : "d-none"}`}
              size={23}
            />
          </div>
          <div
            className="position-relative"
            onClick={() => {
              setAnnuallyData(true);
              setMonthlyData(false);
            }}
          >
            <button
              className={`plans-pricing-btns rounded-1 d-flex align-items-center gap-1 ${
                AnnuallyData ? "pricing-datas" : ""
              }`}
            >
              Annually{" "}
              <p className="mb-0 rounded-1 percent-off-prcing fw-semibold">
                25% Off
              </p>
            </button>
            <IoMdArrowDropdown
              className={`down-arrow ${AnnuallyData ? "d-block" : "d-none"}`}
              size={23}
            />
          </div>
        </div>
        <div className="d-flex align-items-start gap-4 px-4 pt-5 flex-wrap">
          {monthly_data.map((item) => {
            return (
              <div
                key={item.id}
                className="rounded-1 p-2 shadow-sm takreeban-bg auircmzuar position-relative"
              >
                <div
                  className={`nft-item-hot-box ${
                    item.popular ? "d-block" : "d-none"
                  }`}
                >
                  <span>{item.popular}</span>
                </div>
                <div className="some-bg pb-3 pt-4 px-4">
                  <div className="d-flex align-items-center justify-content-between">
                    <h6 className="mb-0 home-sec-2-box-h5 fw-semibold">
                      {item.type}
                    </h6>

                    <div className="d-flex align-items-end gap-2 flex-wrap">
                      <h6
                        className={`home-sec-2-box-h5 mb-0 line-through ${
                          AnnuallyData ? "d-block" : "d-none"
                        }`}
                      >
                        {item.cut_amount}
                      </h6>
                      <h4
                        className={`home-sec-2-box-h5 mb-0 ${
                          monthlyData ? "d-block" : "d-none"
                        }`}
                      >
                        {item.amount}
                      </h4>
                      <h4
                        className={`home-sec-2-box-h5 mb-0 ${
                          AnnuallyData ? "d-block" : "d-none"
                        }`}
                      >
                        {item.annual_amount}
                      </h4>

                      <p
                        className={`mb-0 ${monthlyData ? "d-block" : "d-none"}`}
                        style={{
                          fontSize: "13px",
                          color: "#878a99",
                          fontWeight: "401",
                        }}
                      >
                        {item.time_limit}
                      </p>
                      <p
                        className={`mb-0 ${
                          AnnuallyData ? "d-block" : "d-none"
                        }`}
                        style={{
                          fontSize: "13px",
                          color: "#878a99",
                          fontWeight: "401",
                        }}
                      >
                        {item.annual_time}
                      </p>
                    </div>
                  </div>

                  <p
                    className="mt-3 mb-4"
                    style={{ color: "#878a99", fontSize: "13px" }}
                  >
                    {item.para}
                  </p>

                  <div className="d-flex flex-column gap-3">
                    {item.facilities.map((facility, index) => (
                      <div
                        key={index}
                        className="d-flex align-items-center gap-2"
                      >
                        <div
                          className="rounded-circle d-flex align-items-center justify-content-center"
                          style={{
                            background: facility.status ? "#0ab39c" : "#f06548",
                            padding: "3px",
                          }}
                        >
                          {facility.status ? (
                            <FaCheck color="white" size={8} />
                          ) : (
                            <RxCross1 color="white" size={8} />
                          )}
                        </div>

                        <p className="mb-0" style={{ fontSize: "13px" }}>
                          {facility.bold && (
                            <span className="fw-semibold">
                              {facility.bold}{" "}
                            </span>
                          )}

                          {facility.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <button
                    className={`plannn-btn w-100 mt-4 rounded-1 ${
                      item.btn === "Your Current Plan" ? "disabled-button" : ""
                    }`}
                  >
                    {item.btn}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <h4
          className="text-center fw-semibold home-sec-2-box-h5"
          style={{ paddingTop: "70px" }}
        >
          Choose the plan that's right for you
        </h4>
        <p
          className="mt-1 text-center mb-4 px-4"
          style={{ color: "#878a99", fontSize: "15px" }}
        >
          Simple pricing. No hidden fees. Advanced features for you business.
        </p>
        <div className="d-flex align-items-start gap-4 px-4 pt-5 flex-wrap justify-content-center">
          {plan_data.map((item) => {
            return (
              <div
                key={item.id}
                className="rounded-1 p-2 shadow-sm takreeban-bg auircmzuar position-relative"
              >
                <div
                  className={`nft-item-hot-box ${
                    item.popular ? "d-block" : "d-none"
                  }`}
                >
                  <span>{item.popular}</span>
                </div>
                <div className="pb-3 pt-4 px-4">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex flex-column justify-content-center">
                      <p
                        className="home-sec-2-box-h5 mb-0 fw-semibold"
                        style={{ fontSize: "18px" }}
                      >
                        Basic Plan
                      </p>
                      <p
                        className="mb-0"
                        style={{ fontSize: "13.5px", color: "#878a99" }}
                      >
                        For Startup
                      </p>
                    </div>
                    <div className="d-flex align-items-center justify-content-center atuajfaaliya some-bg rounded-circle">
                      {item.icon}
                    </div>
                  </div>
                  <div className="d-flex align-items-end gap-2 py-4 border-e9ebec">
                    <h4
                      className={`home-sec-2-box-h5 mb-0 d-flex align-items-start`}
                      style={{ gap: "2px" }}
                    >
                      <span
                        className="align-self-start"
                        style={{ fontSize: "18px" }}
                      >
                        $
                      </span>
                      {item.amount}
                    </h4>

                    <p
                      className={`mb-0 ${monthlyData ? "d-block" : "d-none"}`}
                      style={{
                        fontSize: "13px",
                        color: "#878a99",
                        fontWeight: "401",
                      }}
                    >
                      {item.time_limit}
                    </p>
                  </div>

                  <div className="d-flex flex-column gap-3 pt-4">
                    {item.facilities.map((facility, index) => (
                      <div
                        key={index}
                        className="d-flex align-items-center gap-2"
                      >
                        <div
                          className="rounded-circle d-flex align-items-center justify-content-center"
                          style={{
                            background: facility.status ? "#0ab39c" : "#f06548",
                            padding: "3px",
                          }}
                        >
                          {facility.status ? (
                            <FaCheck color="white" size={8} />
                          ) : (
                            <RxCross1 color="white" size={8} />
                          )}
                        </div>

                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", color: "#878a99" }}
                        >
                          {facility.bold && (
                            <span className="fw-semibold">
                              {facility.bold}{" "}
                            </span>
                          )}

                          {facility.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <button
                    className={`plannn-btn w-100 mt-4 rounded-1 ${
                      item.id === 3 ? "fahaafpkfak" : "fkpajf"
                    }`}
                  >
                    {item.btn}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <h4
          className="text-center fw-semibold home-sec-2-box-h5"
          style={{ paddingTop: "70px" }}
        >
          Simple Pricing Plan
        </h4>
        <p
          className="mt-1 text-center mb-4 px-4"
          style={{ color: "#878a99", fontSize: "15px" }}
        >
          Simple pricing. No hidden fees. Advanced features for you business.
        </p>
        <div className="d-flex flex-wrap gap-4 px-4 pb-4">
          {simple_pricing_plan_data.map((item) => {
            return (
              <div
                key={item.id}
                className="d-flex flex-column flex-lg-row rounded-1 justify-content-center shadow-sm iqprnsvaf takreeban-bg position-relative"
              >
                <div class={`triangle ${item.id===2 || item.id===3? "d-block" : "d-none" }`}>
                  <span>New</span>
                </div>
                <div
                  className="d-flex flex-column align-items-center py-3 uatzlkvaj qurvkaru"
                  style={{ gap: "33px" }}
                >
                  <div className="d-flex flex-column gap-1 align-items-center">
                    <h6 className="mb-0 home-sec-2-box-h5">{item.plan}</h6>
                    <p
                      className="mb-0"
                      style={{ fontSize: "13px", color: "#878a99" }}
                    >
                      <span>{item.plan}</span> plans
                    </p>
                  </div>
                  <div className="d-flex align-items-center gap-1">
                    <h2 className="mb-0 home-sec-2-box-h5">
                      <sup>
                        <small style={{ fontSize: "18px" }}>$</small>
                      </sup>
                      {item.amount}
                    </h2>
                    <p
                      className="mb-0"
                      style={{
                        fontSize: "13px",
                        color: "#878a99",
                        fontWeight: "401",
                        paddingTop: "13px",
                      }}
                    >
                      / Per Month
                    </p>
                  </div>
                  <button
                    className="green-btns rounded-1"
                    style={{ padding: "8px 18px", fontSize: "14px" }}
                  >
                    Sign up
                  </button>
                </div>
                <div className="d-flex flex-column py-3 px-3 gap-3 qurvkaru align-items-center">
                  <div className="d-flex align-items-center justify-content-center uranvhain bg-f3f6f9 home-sec-2-box-h5 py-3">
                    Plan Features:
                  </div>
                  <p
                    className="d-flex align-items-center gap-1 mb-0"
                    style={{ fontSize: "13px" }}
                  >
                    Users:{" "}
                    <span className="fw-semibold" style={{ color: "#0ab39c" }}>
                      {item.users}
                    </span>
                  </p>
                  <p
                    className="d-flex align-items-center gap-1 mb-0"
                    style={{ fontSize: "13px" }}
                  >
                    Storage:{" "}
                    <span className="fw-semibold" style={{ color: "#0ab39c" }}>
                      {item.storage}
                    </span>
                  </p>
                  <p
                    className="d-flex align-items-center gap-1 mb-0"
                    style={{ fontSize: "13px" }}
                  >
                    Domain:{" "}
                    <span className="fw-semibold" style={{ color: "#0ab39c" }}>
                      {item.domain}
                    </span>
                  </p>
                  <p
                    className="d-flex align-items-center gap-1 mb-0"
                    style={{ fontSize: "13px" }}
                  >
                    Support:{" "}
                    <span className="fw-semibold" style={{ color: "#0ab39c" }}>
                      {item.support}
                    </span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Pages_Pricing;
