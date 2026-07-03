import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from "@mui/material";
import img_1 from "../assets/avatar-1.jpg";
import img_2 from "../assets/n_m_2.png";
import img_3 from "../assets/n_m_4.png";
import img_4 from "../assets/chashme_wali_larki.jpg";
import img_5 from "../assets/ula_1.jpg";
import img_6 from "../assets/avatar-7.jpg";
import img_7 from "../assets/ping-imgg.jpg";
import img_8 from "../assets/sfaf.png";
import { FiImage } from "react-icons/fi";
import { RiFileZipLine } from "react-icons/ri";

const Pages_Profile_Accordian = () => {
  return (
    <>
      <div className="d-flex flex-column">
        <Accordion
          disableGutters
          elevation={0}
          square
          defaultExpanded
          className="activity-accordion"
        >
          <AccordionSummary expandIcon={null} className="activity-summary">
            <div
              className="activity-item w-100"
              style={{ padding: "20px 0px 0px 0px" }}
            >
              <div className="d-flex align-items-start gap-3 w-100">
                <div className="profile_png">
                  <img src={img_2} alt="profile" />
                </div>

                <div className="flex-grow-1">
                  <Typography
                    className="home-sec-2-box-h5"
                    sx={{
                      fontSize: "14px",
                      fontWeight: 500,
                    }}
                  >
                    Jacqueline Steve
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "12px",
                      color: "#878ea3",
                      mt: 0.5,
                      fontWeight: 401,
                    }}
                  >
                    We has changed 2 attributes on 05:16PM
                  </Typography>
                </div>
              </div>
            </div>
          </AccordionSummary>

          <AccordionDetails className="activity-details">
            <Typography
              sx={{
                fontSize: "13px",
                color: "#878a99",
                lineHeight: 1.8,
                paddingTop: "20px",
              }}
            >
              In an awareness campaign, it is vital for people to begin put 2
              and 2 together and begin to recognize your cause. Too much or too
              little spacing, as in the example below, can make things
              unpleasant for the reader. The goal is to make your text as
              comfortable to read as possible. A wonderful serenity has taken
              possession of my entire soul, like these sweet mornings of spring
              which I enjoy with my whole heart.
            </Typography>
          </AccordionDetails>
        </Accordion>
        <Accordion
          disableGutters
          elevation={0}
          square
          defaultExpanded
          className="activity-accordion"
        >
          <AccordionSummary expandIcon={null} className="activity-summary">
            <div className="activity-item w-100">
              <div className="d-flex align-items-start gap-3 w-100">
                <div className="profile_png rounded-circle">
                  <img src={img_3} alt="profile" />
                </div>

                <div className="flex-grow-1">
                  <Typography
                    className="home-sec-2-box-h5"
                    sx={{
                      fontSize: "14px",
                      fontWeight: 500,
                    }}
                  >
                    Megan Elmore
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "12px",
                      color: "#878ea3",
                      mt: 0.5,
                      fontWeight: 401,
                    }}
                  >
                    Adding a new event with attachments - 04:45PM
                  </Typography>
                </div>
              </div>
            </div>
          </AccordionSummary>

          <AccordionDetails className="activity-details">
            <div className="d-flex gap-2 pt-4 flex-wrap">
              <div className="d-flex align-items-start gap-2 p-2 nft-card rounded-1">
                <FiImage className="mt-1" color="#f06548" />
                <div>
                  <p
                    className="vaurngaj mb-0"
                    style={{ fontSize: "13px", fontWeight: "401" }}
                  >
                    Business Template - UI/UX design
                  </p>
                  <p
                    className="mb-0 mt-2"
                    style={{ color: "#878a99", fontSize: "11.5px" }}
                  >
                    685 KB
                  </p>
                </div>
              </div>
              <div className="d-flex align-items-start gap-2 p-2 nft-card rounded-1">
                <RiFileZipLine className="mt-1" color="#299cdb" />
                <div>
                  <p
                    className="vaurngaj mb-0"
                    style={{ fontSize: "13px", fontWeight: "401" }}
                  >
                    Bank Management System - PSD
                  </p>
                  <p
                    className="mb-0 mt-2"
                    style={{ color: "#878a99", fontSize: "11.5px" }}
                  >
                    685 KB
                  </p>
                </div>
              </div>
            </div>
          </AccordionDetails>
        </Accordion>
        <Accordion
          disableGutters
          elevation={0}
          square
          defaultExpanded
          expanded={true}
          className="activity-accordion"
        >
          <AccordionSummary expandIcon={null} className="activity-summary">
            <div className="activity-item w-100">
              <div className="d-flex align-items-start gap-3 w-100">
                <div className="profile_png">
                  <img src={img_4} alt="profile" />
                </div>

                <div className="flex-grow-1">
                  <Typography
                    className="home-sec-2-box-h5"
                    sx={{
                      fontSize: "14px",
                      fontWeight: 500,
                    }}
                  >
                    Jacqueline Steve
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "12px",
                      color: "#878ea3",
                      mt: 0.5,
                      fontWeight: 401,
                    }}
                  >
                    We has changed 2 attributes on 05:16PM
                  </Typography>
                </div>
              </div>
            </div>
          </AccordionSummary>

          <AccordionDetails className="activity-details"></AccordionDetails>
        </Accordion>
        <Accordion
          disableGutters
          elevation={0}
          square
          defaultExpanded
          className="activity-accordion"
        >
          <AccordionSummary expandIcon={null} className="activity-summary">
            <div
              className="activity-item w-100"
              style={{ padding: "10px 0px" }}
            >
              <div className="d-flex align-items-start gap-3 w-100">
                <div className="profile_png">
                  <img src={img_5} alt="profile" />
                </div>

                <div className="flex-grow-1">
                  <Typography
                    className="home-sec-2-box-h5"
                    sx={{
                      fontSize: "14px",
                      fontWeight: 500,
                    }}
                  >
                    Nancy Martino
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "12px",
                      color: "#878ea3",
                      mt: 0.5,
                      fontWeight: 401,
                    }}
                  >
                    Commented on 12:57PM
                  </Typography>
                </div>
              </div>
            </div>
          </AccordionSummary>

          <AccordionDetails className="activity-details">
            <Typography
              sx={{
                fontSize: "13px",
                color: "#878a99",
                lineHeight: 1.8,
                paddingTop: "8px",
              }}
            >
              <em>
                " A wonderful serenity has taken possession of my entire soul,
                like these sweet mornings of spring which I enjoy with my whole
                heart. Each design is a new, unique piece of art birthed into
                this world, and while you have the opportunity to be creative
                and make your own style choices. "
              </em>
            </Typography>
          </AccordionDetails>
        </Accordion>
        <Accordion
          disableGutters
          elevation={0}
          square
          defaultExpanded
          className="authaga815g takreeban-bg"
        >
          <AccordionSummary expandIcon={null} className="activity-summary">
            <div className="activity-item w-100">
              <div className="d-flex align-items-start gap-3 w-100">
                <div className="profile_png">
                  <img src={img_6} alt="profile" />
                </div>

                <div className="flex-grow-1">
                  <Typography
                    className="home-sec-2-box-h5"
                    sx={{
                      fontSize: "14px",
                      fontWeight: 500,
                    }}
                  >
                    Lewis Arnold
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "12px",
                      color: "#878ea3",
                      mt: 0.5,
                      fontWeight: 401,
                    }}
                  >
                    Create new project building product - 10:05AM
                  </Typography>
                </div>
              </div>
            </div>
          </AccordionSummary>

          <AccordionDetails className="activity-details">
            <Typography
              sx={{
                fontSize: "13px",
                color: "#878a99",
                lineHeight: 1.8,
                paddingTop: "30px",
              }}
            >
              Every team project can have a velzon. Use the velzon to share
              information with your team to understand and contribute to your
              project.
            </Typography>
            <div className="d-flex mt-2">
              <img
                src={img_7}
                className="rounded-circle"
                style={{ border: "2px solid white" }}
                width={33}
                alt=""
              />
              <img
                src={img_8}
                className="rounded-circle"
                style={{ marginLeft: "-10px", border: "2px solid white" }}
                width={33}
                alt=""
              />
              <img
                src={img_5}
                className="rounded-circle"
                style={{ marginLeft: "-10px", border: "2px solid white" }}
                width={33}
                alt=""
              />
              <div
                className="rounded-circle px-2 d-flex justify-content-center align-items-center text-white"
                style={{
                  fontSize: "13px",
                  background: "#405189",
                  marginLeft: "-10px",
                  border: "2px solid white",
                }}
              >
                2+
              </div>
            </div>
          </AccordionDetails>
        </Accordion>
      </div>
    </>
  );
};

export default Pages_Profile_Accordian;
