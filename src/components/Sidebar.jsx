import React, { useContext, useState } from "react";
import Logo from "./../assets/logo.png";
import blackLogo from "./../assets/logo-dark.png";
import { RiDashboard2Line } from "react-icons/ri";
import { IoMdAnalytics } from "react-icons/io";
import { Sidebar_Context } from "../context/Sidebar_Context";
import { Link, NavLink, useLocation } from "react-router-dom";
import { SiCivicrm } from "react-icons/si";
import { SiCryptomator } from "react-icons/si";
import { GoProjectSymlink } from "react-icons/go";
import { RiNftFill } from "react-icons/ri";
import { BsFillJournalBookmarkFill } from "react-icons/bs";
import { FaBlog } from "react-icons/fa";

const Sidebar = () => {
  const location = useLocation();
  const { sidebar, setSidebar, sidebarBgChange } = useContext(Sidebar_Context);
  const sidebarData = [
    {
      title: "Dashboard",
      icon: <RiDashboard2Line size={19} />,
      url: "/",
    },
    {
      title: "Analytics",
      icon: <IoMdAnalytics size={19} />,
      url: "/analytics",
    },
    {
      title: "CRM",
      icon: <SiCivicrm size={19} />,
      url: "/crm",
    },
    {
      title: "Crypto",
      icon: <SiCryptomator size={19} />,
      url: "/crypto",
    },
    {
      title: "Projects",
      icon: <GoProjectSymlink size={19} />,
      url: "/projects",
    },
    {
      title: "NFT",
      icon: <RiNftFill size={19} />,
      url: "/nft",
    },
    {
      title: "Job",
      icon: <BsFillJournalBookmarkFill size={19} />,
      url: "/job",
    },
    {
      title: "Blog",
      icon: <FaBlog size={19} />,
      url: "/blog",
      badge: "New",
    },
  ];

  return (
    <div>
      <div
        onClick={() => setSidebar((prev) => !prev)}
        className={`sidebar-overlay ${sidebar ? "d-block" : "d-none"}`}
      ></div>
      <div
        className={`py-4 sidebar-wrapper ${
          sidebarBgChange === "sidebar-light" ? "sidebar-light" : ""
        } ${sidebarBgChange === "sidebar-dark" ? "sidebar-dark" : ""} ${
          sidebarBgChange === "sidebar-gradient" ? "sidebar-gradient" : ""
        }
    ${sidebar ? "sidebar-block" : "sidebar-none"}`}
      >
        <div
          className={`${
            sidebarBgChange === "sidebar-light" ? "d-block" : "d-none"
          }`}
        >
          <Link
            to="/"
            className="logo-parent justify-content-center align-items-center pb-3"
          >
            <img className="" width={100} src={blackLogo} alt="" />
          </Link>
        </div>
        <div
          className={`${
            sidebarBgChange === "sidebar-dark" ||
            sidebarBgChange === "sidebar-gradient"
              ? "d-block"
              : "d-none"
          }`}
        >
          <Link
            to="/"
            className="logo-parent justify-content-center align-items-center pb-3"
          >
            <img className="" width={100} src={Logo} alt="" />
          </Link>
        </div>
        <ul className="nav_scroll">
          <p
            className={`fw-bold mt-lg-3 mb-0 sidebar-menu-text ${
              sidebarBgChange === "sidebar-light" ? "sidebar-text-colors" : ""
            } ${
              sidebarBgChange === "sidebar-gradient"
                ? "sidebar-text-colors"
                : ""
            }`}
          >
            MENU
          </p>
          {sidebarData.map((item, index) => (
            <div className="ps-1 mt-3 pe-4" key={index}>
              <NavLink
                to={item.url}
                onClick={() => setSidebar((prev) => !prev)}
                className={({ isActive }) =>
                  `d-flex justify-content-between align-items-center text-decoration-none px-2 py-2 rounded ${
                    isActive
                      ? sidebarBgChange === "sidebar-light"
                        ? "text-dark"
                        : "text-white"
                      : sidebarBgChange === "sidebar-light"
                      ? "sidebar-text-colors_light"
                      : "text-color"
                  }`
                }
              >
                <div
                  className="d-flex align-items-center gap-2"
                  style={{ fontSize: "14px" }}
                >
                  <span>{item.icon}</span>
                  <span>{item.title}</span>
                </div>

                {item.badge && (
                  <div
                    className="text-white px-1 rounded-1 fw-semibold"
                    style={{
                      backgroundColor: "#0ab39c",
                      fontSize: "11px",
                    }}
                  >
                    {item.badge}
                  </div>
                )}
              </NavLink>
            </div>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
