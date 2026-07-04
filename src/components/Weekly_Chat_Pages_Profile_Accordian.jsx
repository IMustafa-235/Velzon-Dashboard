import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from "@mui/material";
import img_5 from "../assets/ula_1.jpg";
import img_6 from "../assets/avatar-7.jpg";
import img_7 from "../assets/ping-imgg.jpg";
import img_8 from "../assets/sfaf.png";
import img_9 from "../assets/gh_1.jpg";
import img_10 from "../assets/gh.jpg";
import img_11 from "../assets/gh_2.jpg";
import img_12 from "../assets/pp_2.jpg";
import img_14 from "../assets/chashme_wali_larki.jpg";
import img_13 from "../assets/n_m_3.png";
import { MdOutlineOtherHouses } from "react-icons/md";
import { RiShoppingBagLine } from "react-icons/ri";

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
              style={{ padding: "20px 0px" }}
            >
              <div className="d-flex align-items-start gap-3 w-100">
                <div className="profile_png">
                  <img src={img_8} alt="profile" />
                </div>

                <div className="flex-grow-1">
                  <Typography
                    className="home-sec-2-box-h5"
                    sx={{
                      fontSize: "14px",
                      fontWeight: 500,
                    }}
                  >
                    Joseph Parker
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "12px",
                      color: "#878ea3",
                      mt: 0.5,
                      fontWeight: 401,
                    }}
                  >
                    New people joined with our company - Yesterday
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
              }}
            >
              It makes a statement, it's impressive graphic design. Increase or
              decrease the letter spacing depending on the situation and try,
              try again until it looks right, and each letter has the perfect
              spot of its own.
            </Typography>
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
                  <div className="rounded-circle py-2 bg-f3f6f9 d-flex align-items-center justify-content-center">
                    <RiShoppingBagLine color="#f0704e" size={14} />
                  </div>
                </div>
                <div className="flex-grow-1">
                  <div className="d-flex align-items-center gap-2">
                    <Typography
                      className="home-sec-2-box-h5"
                      sx={{
                        fontSize: "14px",
                        fontWeight: 500,
                      }}
                    >
                      Your order is placed
                    </Typography>
                    <div
                      className="d-flex align-items-center justify-content-center px-2 fkpajf fw-semibold rounded-1"
                      style={{ fontSize: "11px" }}
                    >
                      Completed
                    </div>
                  </div>

                  <Typography
                    sx={{
                      fontSize: "12px",
                      color: "#878ea3",
                      mt: 0.5,
                      fontWeight: 401,
                    }}
                  >
                    These customers can rest assured their order has been placed
                    - 1 week Ago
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
              className="activity-item w-100 h-100"
              style={{ padding: "10px 0px" }}
            >
              <div className="d-flex align-items-start gap-3 w-100">
                <div className="profile_png">
                  <div className="rounded-circle py-2 bg-f3f6f9 d-flex align-items-center justify-content-center">
                    <MdOutlineOtherHouses color="#0ab39c" size={14} />
                  </div>
                </div>

                <div className="flex-grow-1">
                  <Typography
                    className="home-sec-2-box-h5"
                    sx={{
                      fontSize: "14px",
                      fontWeight: 500,
                    }}
                  >
                    Velzon admin dashboard templates layout upload
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "12px",
                      color: "#878ea3",
                      mt: 0.5,
                      fontWeight: 401,
                    }}
                  >
                    We talked about a project on linkedin - 1 week Ago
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
              <em>
                Powerful, clean & modern responsive bootstrap 5 admin template.
                The maximum file size for uploads in this demo :
              </em>
              <div className="d-flex gap-2 p-2 location-heading-parent autahvahhg my-1 flex-wrap">
                <img src={img_9} className="rounded-1" width={85} alt="" />
                <img src={img_12} className="rounded-1" width={85} alt="" />
                <img src={img_11} className="rounded-1" width={85} alt="" />
                <img src={img_10} className="rounded-1" width={85} alt="" />
              </div>
            </Typography>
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
                  <img src={img_13} alt="" />
                </div>
                <div className="flex-grow-1">
                  <div className="d-flex align-items-center gap-2">
                    <Typography
                      className="home-sec-2-box-h5"
                      sx={{
                        fontSize: "14px",
                        fontWeight: 500,
                      }}
                    >
                      New ticket created
                    </Typography>
                    <div
                      className="d-flex align-items-center justify-content-center px-2 jfamaajf fw-semibold rounded-1"
                      style={{ fontSize: "11px", color: "#299cdb" }}
                    >
                      Inprogress
                    </div>
                  </div>

                  <Typography
                    sx={{
                      fontSize: "12px",
                      color: "#878ea3",
                      mt: 0.5,
                      fontWeight: 401,
                    }}
                  >
                    User <span style={{ color: "#427bf1" }}>Jack365</span>{" "}
                    submitted a ticket - 2 week Ago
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
          className="authaga815g takreeban-bg"
        >
          <AccordionSummary expandIcon={null} className="activity-summary">
            <div className="activity-item w-100">
              <div className="d-flex align-items-start gap-3 w-100">
                <div className="profile_png">
                  <img src={img_14} alt="profile" />
                </div>

                <div className="flex-grow-1">
                  <Typography
                    className="home-sec-2-box-h5"
                    sx={{
                      fontSize: "14px",
                      fontWeight: 500,
                    }}
                  >
                    Jennifer Carter
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "12px",
                      color: "#878ea3",
                      mt: 0.5,
                      fontWeight: 401,
                    }}
                  >
                    Commented - 4 week Ago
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
              <em>
                " This is an awesome admin dashboard template. It is extremely
                well structured and uses state of the art components (e.g. one
                of the only templates using boostrap 5.1.3 so far). / integrated
                it into a Rails 6 project. Needs manual integration work of
                course but the template structure made it easy.
              </em>
            </Typography>
          </AccordionDetails>
        </Accordion>
      </div>
    </>
  );
};

export default Pages_Profile_Accordian;
