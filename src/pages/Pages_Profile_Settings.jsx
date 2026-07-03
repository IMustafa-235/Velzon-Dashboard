import React, { useContext, useRef, useState, useEffect } from "react";
import { LayoutChangeContext } from "../context/LayoutChange";
import { RiGlobalFill, RiImageEditLine } from "react-icons/ri";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import avater1 from "./../assets/avatar-1.jpg";
import { FaCamera, FaDribbble, FaGithub, FaPinterest } from "react-icons/fa";
import { RiEditBoxLine } from "react-icons/ri";
import { FiPlus } from "react-icons/fi";
import { HiOutlineDeviceMobile } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { MdKeyboardArrowDown } from "react-icons/md";

const Pages_Profile_Settings = () => {
  const { layout } = useContext(LayoutChangeContext);
  const [progress, setProgress] = useState(0);
  const [coverImage, setCoverImage] = useState("");
  const [profileImage, setProfileImage] = useState(avater1);
  const [personalDetails, setPersonalDetails] = useState(true);
  const [changePassword, setChangePassword] = useState(false);
  const [experience, setExperience] = useState(false);
  const [privacy, setPrivacy] = useState(false);

  const skills = [
    "Python",
    "Illustrator",
    "CSS",
    "HTML",
    "Javascript",
    "Photoshop",
    "PHP",
  ];

  const [selectedSkills, setSelectedSkills] = useState(["Javascript"]);
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const skillRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (skillRef.current && !skillRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const filteredSkills = skills.filter(
    (item) => !selectedSkills.includes(item)
  );

  const addSkill = (skill) => {
    setSelectedSkills([...selectedSkills, skill]);
    setShowDropdown(true);
  };

  const removeSkill = (skill) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skill));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const imageUrl = URL.createObjectURL(file);
    setCoverImage(imageUrl);
    toast.success("Cover image updated successfully");
  };
  const handleProfileImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const imageUrl = URL.createObjectURL(file);
    setProfileImage(imageUrl);
    toast.success("Profile image updated successfully");
  };
  useEffect(() => {
    setTimeout(() => {
      setProgress(30);
    }, 100);
  }, []);

  const login_history_data = [
    {
      id: 1,
      phone: "iPhone 12 Pro",
      address: "Los Angeles, United States - March 16 at 2:47PM",
    },
    {
      id: 2,
      phone: "Apple iPad Pro",
      address: "Los Angeles, United States - March 16 at 2:47PM",
    },
    {
      id: 3,
      phone: "Galaxy S21 Ultra 5G",
      address: "Conneticut, United States - June 12 at 3:24PM",
    },
    {
      id: 4,
      phone: "Dell Inspiron 14",
      address: "Phoenix, United States - July 26 at 8:10AM",
    },
  ];

  const notificationData = [
    {
      id: 1,
      title: "Direct messages",
      subtitle: "Messages from people you follow",
      status: true,
    },
    {
      id: 2,
      title: "Show desktop notifications",
      subtitle:
        'Choose the option you want as your default setting. Block a site: Next to "Not allowed to send notifications," click Add.',
      status: true,
    },
    {
      id: 3,
      title: "Show email notifications",
      subtitle:
        "Under Settings, choose Notifications. Under Select an account, choose the account to enable notifications for.",
      status: false,
    },
    {
      id: 4,
      title: "Show chat notifications",
      subtitle:
        "To prevent duplicate mobile notifications from the Gmail and Chat apps, in settings, turn off Chat notifications.",
      status: false,
    },
    {
      id: 5,
      title: "Show purchase notifications",
      subtitle:
        "Get real-time purchase alerts to protect yourself from fraudulent charges.",
      status: false,
    },
  ];
  const [notificationValue, setNotificationValue] = useState(notificationData);
  const handleToggle = (id) => {
    setNotificationValue((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: !item.status } : item
      )
    );
  };

  return (
    <div className="home-bg">
      <div className={`${layout === "horizontal" ? "container" : ""}`}>
        <div
          className={`profile-page-bg-img ${
            layout === "horizontal" ? "it82fagh" : ""
          }`}
          style={{
            backgroundImage: coverImage ? `url(${coverImage})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="d-flex justify-content-end px-4 py-3">
            <input
              type="file"
              id="fileUpload"
              hidden
              accept=".jpg,.jpeg,.png,.webp"
              onChange={handleImageChange}
            />

            <label
              htmlFor="fileUpload"
              className="takreeban-bg rounded-1 py-2 px-3 d-flex justify-content-center align-items-center gap-2 border-0 color-8d8e90"
              style={{ fontSize: "13px", cursor: "pointer" }}
            >
              <RiImageEditLine /> Change Cover
            </label>
          </div>
        </div>
        <div
          className={`parts-of-pages-profile-content w-100 py-4 py-lg-0 ${
            layout === "horizontal" ? "ps-lg-4 pe-lg-5" : "px-4"
          }`}
        >
          <div>
            <div className="d-flex align-items-start gap-4 oiuagtnvap flex-column flex-lg-row">
              <div className="d-flex flex-column gap-4 utqjagaghhag">
                <div className="shadow-sm rounded-1 p-3 takreeban-bg d-flex flex-column justify-content-center align-items-center">
                  <div
                    className="rounded-circle bg-f3f6f9 position-relative"
                    style={{ padding: "0px" }}
                  >
                    <img
                      src={profileImage}
                      className="rounded-circle"
                      style={{
                        objectFit: "contain",
                        objectPosition: "center",
                        backgroundColor: "#f5f5f5",
                      }}
                      width={110}
                      height={110}
                      alt=""
                    />
                    <div className="d-flex align-items-center justify-content-center rounded-circle py-1 px-2 bg-f3f6f9 position-absolute uoiatnvajfnv">
                      <input
                        type="file"
                        id="profileImg"
                        hidden
                        accept=".jpg,.jpeg,.png,.webp"
                        onChange={handleProfileImage}
                      />
                      <label
                        htmlFor="profileImg"
                        style={{ marginBottom: "2px" }}
                      >
                        <FaCamera className="home-sec-2-box-h5" size={13} />
                      </label>
                    </div>
                  </div>
                  <h6 className="home-sec-2-box-h5 mb-1 mt-4">Anna Adme</h6>
                  <p
                    className="mb-0"
                    style={{ color: "#878a99", fontSize: "13px" }}
                  >
                    Lead Designer / Developer
                  </p>
                </div>
                <div className="shadow-sm rounded-1 takreeban-bg p-3 d-flex flex-column gap-5 justify-content-center">
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="mb-0 home-sec-2-box-h5">
                      Complete Your Profile
                    </h6>
                    <div
                      className="rounded-1 bg-f3f6f9 d-flex align-items-center justify-content-center gap-2 fw-semibold"
                      style={{
                        color: "#405189",
                        fontSize: "12px",
                        padding: "1px 5px",
                      }}
                    >
                      <RiEditBoxLine style={{ strokeWidth: 1 }} /> Edit
                    </div>
                  </div>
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
                <div className="shadow-sm rounded-1 takreeban-bg p-3 d-flex flex-column gap-4 justify-content-center">
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="mb-0 home-sec-2-box-h5">Portfolio</h6>
                    <div
                      className="rounded-1 bg-f3f6f9 d-flex align-items-center justify-content-center gap-2 fw-semibold"
                      style={{
                        color: "#405189",
                        fontSize: "12px",
                        padding: "1px 5px",
                      }}
                    >
                      <FiPlus style={{ strokeWidth: 3 }} /> Add
                    </div>
                  </div>
                  <div className="d-flex flex-column gap-3">
                    <div className="d-flex gap-3 align-items-center">
                      <div className="rounded-circle p-2 home-bg d-flex align-items-center justify-content-center">
                        <FaGithub />
                      </div>
                      <input
                        placeholder="@daveadame"
                        className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                        type="text"
                      />
                    </div>
                    <div className="d-flex gap-3 align-items-center">
                      <div
                        className="rounded-circle p-2 home-bg d-flex align-items-center justify-content-center"
                        style={{ background: "#405189" }}
                      >
                        <RiGlobalFill color="white" />
                      </div>
                      <input
                        placeholder="www.velzon.com"
                        className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                        type="text"
                      />
                    </div>
                    <div className="d-flex gap-3 align-items-center">
                      <div
                        className="rounded-circle p-2 home-bg d-flex align-items-center justify-content-center"
                        style={{ background: "#0ab39c" }}
                      >
                        <FaDribbble color="white" />
                      </div>
                      <input
                        placeholder="@dave_adame"
                        className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                        type="text"
                      />
                    </div>
                    <div className="d-flex gap-3 align-items-center">
                      <div
                        className="rounded-circle p-2 home-bg d-flex align-items-center justify-content-center"
                        style={{ background: "#f06548" }}
                      >
                        <FaPinterest color="white" />
                      </div>
                      <input
                        placeholder="Advance Dave"
                        className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                        type="text"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-1 shadow-sm takreeban-bg py-3 aoiurnva9vn">
                <div className="d-flex vlkjsayaf flex-wrap border-e9ebec px-3">
                  <p
                    className={`mb-0 yathfuga ${
                      personalDetails ? "autyat97" : ""
                    }`}
                    onClick={() => {
                      setPersonalDetails(true);
                      setChangePassword(false);
                      setExperience(false);
                      setPrivacy(false);
                    }}
                  >
                    Personal Details
                  </p>
                  <p
                    className={`mb-0 yathfuga ${
                      changePassword ? "autyat97" : ""
                    }`}
                    onClick={() => {
                      setPersonalDetails(false);
                      setChangePassword(true);
                      setExperience(false);
                      setPrivacy(false);
                    }}
                  >
                    Change Password
                  </p>
                  <p
                    className={`mb-0 yathfuga ${experience ? "autyat97" : ""}`}
                    onClick={() => {
                      setPersonalDetails(false);
                      setChangePassword(false);
                      setExperience(true);
                      setPrivacy(false);
                    }}
                  >
                    Experience
                  </p>
                  <p
                    className={`mb-0 yathfuga ${privacy ? "autyat97" : ""}`}
                    onClick={() => {
                      setPersonalDetails(false);
                      setChangePassword(false);
                      setExperience(false);
                      setPrivacy(true);
                    }}
                  >
                    Privacy Policy
                  </p>
                </div>
                <div className={`${personalDetails ? "d-block" : "d-none"}`}>
                  <div className="d-flex flex-column gap-3 justify-content-center pt-4 px-4">
                    <div className="d-flex flex-wrap gap-3">
                      <div className="d-flex flex-column gap-2 justify-content-center pahaajf">
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          First Name
                        </p>
                        <input
                          placeholder="Dave"
                          className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                          type="text"
                        />
                      </div>
                      <div className="d-flex flex-column gap-2 justify-content-center pahaajf ms-lg-1">
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          Last Name
                        </p>
                        <input
                          placeholder="Adame"
                          className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                          type="text"
                        />
                      </div>
                      <div className="d-flex flex-column gap-2 justify-content-center pahaajf">
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          Adame
                        </p>
                        <input
                          placeholder="+(1) 987 6543"
                          className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                          type="text"
                        />
                      </div>
                      <div className="d-flex flex-column gap-2 justify-content-center pahaajf ms-lg-1">
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          Email Address
                        </p>
                        <input
                          placeholder="daveadame@velzon.com"
                          className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                          type="text"
                        />
                      </div>
                    </div>
                    <div className="d-flex flex-column gap-2 justify-content-center w-100">
                      <p
                        className="mb-0"
                        style={{ fontSize: "13px", fontWeight: "401" }}
                      >
                        Joining Date
                      </p>
                      <input
                        placeholder="24 Nov, 2021"
                        className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                        type="text"
                      />
                    </div>

                    <div className="d-flex flex-column gap-2 justify-content-center w-100">
                      <p
                        className="mb-0"
                        style={{ fontSize: "13px", fontWeight: 401 }}
                      >
                        Skills
                      </p>

                      <div ref={skillRef} className="position-relative w-100">
                        <div
                          className="yrugnvafj rounded-1 px-2 py-2 takreeban-bg black-d6d6d6 d-flex flex-wrap align-items-center gap-2"
                          onClick={() => setShowDropdown(true)}
                          style={{ minHeight: "45px", cursor: "text" }}
                        >
                          {selectedSkills.map((skill) => (
                            <div
                              key={skill}
                              className="d-flex align-items-center rounded-2 text-white px-2 py-1"
                              style={{
                                background: "#405189",
                                fontSize: "11px",
                              }}
                            >
                              {skill}

                              <span
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeSkill(skill);
                                }}
                                style={{
                                  marginLeft: "8px",
                                  cursor: "pointer",
                                  fontWeight: "bold",
                                }}
                              >
                                <IoClose size={17} />
                              </span>
                            </div>
                          ))}

                          <input
                            value={search}
                            onChange={(e) => {
                              setSearch(e.target.value);
                              setShowDropdown(true);
                            }}
                            readOnly
                            placeholder={`${
                              selectedSkills.length > 0 ? "" : "Select Skills"
                            }`}
                            style={{
                              border: "none",
                              outline: "none",
                              flex: 1,
                              minWidth: "120px",
                              background: "transparent",
                            }}
                          />
                        </div>

                        {showDropdown && filteredSkills.length > 0 && (
                          <div
                            className="position-absolute bg-white shadow-sm rounded mt-1 w-100"
                            style={{
                              zIndex: 1000,
                              maxHeight: "auto",
                            }}
                          >
                            {filteredSkills.map((skill) => (
                              <div
                                key={skill}
                                style={{ cursor: "pointer", fontSize: "12px" }}
                                className="px-3 py-2 takreeban-bg"
                                onClick={() => addSkill(skill)}
                              >
                                {skill}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="d-flex flex-wrap gap-3">
                      <div className="d-flex flex-column gap-2 justify-content-center pahaajf">
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          Designation
                        </p>
                        <input
                          placeholder="Lead Designer / Developer"
                          className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                          type="text"
                        />
                      </div>
                      <div className="d-flex flex-column gap-2 justify-content-center pahaajf ms-lg-1">
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          Website
                        </p>
                        <input
                          placeholder="www.velzon.com"
                          className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                          type="text"
                        />
                      </div>
                    </div>
                    <div className="d-flex flex-wrap gap-3">
                      <div className="d-flex flex-column gap-2 justify-content-center shgy9s">
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          City
                        </p>
                        <input
                          placeholder="California"
                          className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                          type="text"
                        />
                      </div>
                      <div className="d-flex flex-column gap-2 justify-content-center shgy9s ms-lg-1">
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          Country
                        </p>
                        <input
                          placeholder="United States"
                          className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                          type="text"
                        />
                      </div>
                      <div className="d-flex flex-column gap-2 justify-content-center shgy9s ms-lg-1">
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          Zip Code
                        </p>
                        <input
                          placeholder="90011"
                          className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                          type="text"
                        />
                      </div>
                    </div>
                    <div className="d-flex flex-column gap-2 justify-content-center w-100">
                      <p
                        className="mb-0"
                        style={{ fontSize: "13px", fontWeight: "401" }}
                      >
                        Description
                      </p>
                      <textarea
                        placeholder="Hi I'm Anna Adame,It will be as simple as Occidental; in fact, it will be Occidental. To an English person, it will seem like simplified English, as a skeptical Cambridge friend of mine told me what Occidental is European languages are members of the same family."
                        className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6 products_scrollbar"
                        type="textarea"
                      ></textarea>
                    </div>
                  </div>
                </div>
                <div className={`${changePassword ? "d-block" : "d-none"}`}>
                  <div className="pt-4 px-4">
                    <div className="d-flex flex-wrap gap-3">
                      <div className="d-flex flex-column gap-2 justify-content-center shgy9s">
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          Old Password*
                        </p>
                        <input
                          placeholder="Enter current password"
                          className="w-100 yrugnvafj ja8ufanv rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                          type="password"
                        />
                      </div>
                      <div className="d-flex flex-column gap-2 justify-content-center shgy9s ms-lg-1">
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          New Password*
                        </p>
                        <input
                          placeholder="Enter New Password"
                          className="w-100 yrugnvafj ja8ufanv rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                          type="text"
                        />
                      </div>
                      <div className="d-flex flex-column gap-2 justify-content-center shgy9s ms-lg-1">
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          Confirm Password*
                        </p>
                        <input
                          placeholder="Confirm Password"
                          className="w-100 yrugnvafj ja8ufanv rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                          type="text"
                        />
                      </div>
                    </div>
                    <p
                      className="mb-3 text-decoration-underline mt-2"
                      style={{ color: "#405189", fontSize: "13px" }}
                    >
                      Forgot Password ?
                    </p>
                    <div className="d-flex justify-content-end">
                      <button className="add-task-btn rounded-1 px-3 py-2">
                        Change Passowrd
                      </button>
                    </div>
                    <div className="mt-4">
                      <div className="d-flex justify-content-between align-items-center border-e9ebec pb-3">
                        <h6 className="home-sec-2-box-h5 mb-0">
                          Login History
                        </h6>
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", color: "#33416e" }}
                        >
                          All Logout
                        </p>
                      </div>
                      <div className="d-flex flex-column gap-3 justify-content-center mt-3 products_scrollbar">
                        {login_history_data.map((item) => {
                          return (
                            <div
                              className="d-flex align-items-center justify-content-between gap-3"
                              key={item.id}
                            >
                              <div className="d-flex align-items-center gap-3">
                                <div
                                  className="d-flex align-items-center justify-content-center rounded-1 bg-f3f6f9"
                                  style={{ padding: "15px" }}
                                >
                                  <HiOutlineDeviceMobile
                                    size={18}
                                    color="#405189"
                                  />
                                </div>
                                <div className="d-flex flex-column gap-1 justify-content-center">
                                  <p
                                    className="mb-0 home-sec-2-box-h5"
                                    style={{
                                      fontSize: "13px",
                                      fontWeight: "401",
                                    }}
                                  >
                                    {item.phone}
                                  </p>
                                  <p
                                    className="mb-0 text-nowrap"
                                    style={{
                                      fontSize: "13px",
                                      color: "#878a99",
                                    }}
                                  >
                                    {item.address}
                                  </p>
                                </div>
                              </div>
                              <p
                                className="mb-0"
                                style={{ color: "#405189", fontSize: "13px" }}
                              >
                                Logout
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`${experience ? "d-block" : "d-none"}`}>
                  <div className="d-flex flex-column gap-3 justify-content-center pt-4 px-4">
                    <div className="d-flex flex-column gap-2 justify-content-center w-100">
                      <p
                        className="mb-0"
                        style={{ fontSize: "13px", fontWeight: "401" }}
                      >
                        Job Title
                      </p>
                      <input
                        placeholder="Lead Designer / Developer"
                        className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                        type="text"
                      />
                    </div>
                    <div className="d-flex align-items-center justify-content-center gap-4 flex-column flex-lg-row">
                      <div className="d-flex flex-column gap-2 justify-content-center auitjvamv w-100-percent">
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          Job Title
                        </p>
                        <input
                          placeholder="Lead Designer / Developer"
                          className="w-100 yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6"
                          type="text"
                        />
                      </div>

                      <div className="d-flex flex-column gap-2 justify-content-center w-100-percent vnvafiov">
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", fontWeight: "401" }}
                        >
                          Experience Years
                        </p>
                        <button className="yrugnvafj w-100 rounded-1 py-2 px-3 takreeban-bg black-d6d6d6 d-flex align-items-center justify-content-between">
                          <p className="mb-0" style={{ fontSize: "13px" }}>
                            2017
                          </p>
                          <MdKeyboardArrowDown size={16} />
                        </button>
                      </div>
                      <p
                        className="mb-0 pt-lg-4 home-sec-2-box-h5"
                        style={{ fontSize: "13px" }}
                      >
                        to
                      </p>
                      <div className="d-flex flex-column gap-2 justify-content-center mt-lg-4 w-100-percent vnvafiov">
                        <button className="yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6 d-flex align-items-center justify-content-between w-100">
                          <p className="mb-0" style={{ fontSize: "13px" }}>
                            2020
                          </p>
                          <MdKeyboardArrowDown size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="d-flex flex-column justify-content-center gap-2">
                      <p
                        className="mb-0"
                        style={{ fontSize: "13px", fontWeight: "401" }}
                      >
                        Job Description
                      </p>
                      <textarea
                        placeholder="You always want to make sure that your fonts work well together and try to limit the number of fonts you use to three or less. Experiment and play around with the fonts that you already have in the software you're working with reputable font websites."
                        className="yrugnvafj rounded-1 py-2 px-3 takreeban-bg black-d6d6d6 products_scrollbar"
                        id=""
                        cols="10"
                        rows="3"
                      ></textarea>
                    </div>
                    <button className="align-self-end add-task-btn rounded-1 py-2 px-3">
                      Delete
                    </button>
                    <div className="d-flex gap-2">
                      <button className="add-task-btn rounded-1 py-2 px-3">
                        Update
                      </button>
                      <button
                        className="add-task-btn rounded-1 py-2 px-3"
                        style={{ background: "#405189" }}
                      >
                        Add New
                      </button>
                    </div>
                  </div>
                </div>
                <div className={`${privacy ? "d-block" : "d-none"}`}>
                  <div className="pt-4 px-4">
                    <div>
                      <h6 className="home-sec-2-box-h5 text-decoration-underline mb-3">
                        Security:
                      </h6>
                      <div className="d-flex flex-column gap-4">
                        <div className="d-flex align-items-start flex-md-row flex-column gap-4">
                          <div className="d-flex flex-column justify-content-center gap-1">
                            <p
                              className="mb-0 home-sec-2-box-h5"
                              style={{ fontSize: "14px", fontWeight: "401" }}
                            >
                              Two-factor Authentication
                            </p>
                            <p
                              className="mb-0"
                              style={{ fontSize: "13px", color: "#878a99" }}
                            >
                              Two-factor authentication is an enhanced security
                              meansur. Once enabled, you'll be required to give
                              two types of identification when you log into
                              Google Authentication and SMS are Supported.
                            </p>
                          </div>
                          <div>
                            <button
                              className="px-2 py-1 rounded-1 text-white border-0 text-nowrap"
                              style={{
                                fontSize: "12px",
                                background: "#405189",
                              }}
                            >
                              Enable Two-facor Authentication
                            </button>
                          </div>
                        </div>
                        <div className="d-flex gap-4 align-items-start flex-md-row flex-column gap-4">
                          <div className="d-flex flex-column justify-content-center gap-1">
                            <p
                              className="mb-0 home-sec-2-box-h5"
                              style={{ fontSize: "14px" }}
                            >
                              Secondary Verification
                            </p>
                            <p
                              className="mb-0"
                              style={{ fontSize: "13px", color: "#878a99" }}
                            >
                              The first factor is a password and the second
                              commonly includes a text with a code sent to your
                              smartphone, or biometrics using your fingerprint,
                              face, or retina.
                            </p>
                          </div>
                          <div>
                            <button
                              className="px-2 py-1 rounded-1 text-white border-0 text-nowrap"
                              style={{
                                fontSize: "12px",
                                background: "#405189",
                              }}
                            >
                              Set up secondary method
                            </button>
                          </div>
                        </div>
                        <div className="d-flex gap-4 align-items-start flex-md-row flex-column gap-4">
                          <div className="d-flex flex-column justify-content-center gap-1">
                            <p
                              className="mb-0 home-sec-2-box-h5"
                              style={{ fontSize: "14px" }}
                            >
                              Set up secondary method
                            </p>
                            <p
                              className="mb-0"
                              style={{ fontSize: "13px", color: "#878a99" }}
                            >
                              A backup code is automatically generated for you
                              when you turn on two-factor authentication through
                              your iOS or Android Twitter app. You can also
                              generate a backup code on twitter.com.
                            </p>
                          </div>
                          <div>
                            <button
                              className="px-2 py-1 rounded-1 text-white border-0 text-nowrap"
                              style={{
                                fontSize: "12px",
                                background: "#405189",
                              }}
                            >
                              Generate backup codes
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4">
                        <h6 className="home-sec-2-box-h5 text-decoration-underline mb-3">
                          Application Notifications:
                        </h6>
                        <div className="d-flex flex-column gap-3">
                          {notificationValue.map((item) => {
                            return (
                              <div
                                key={item.id}
                                className="d-flex align-items-start justify-content-between"
                              >
                                <div className="d-flx flex-column justify-content-center gap-2">
                                  <p
                                    className="mb-0"
                                    style={{
                                      fontSize: "13px",
                                      fontWeight: "402",
                                    }}
                                  >
                                    {item.title}
                                  </p>
                                  <p
                                    className="mb-0"
                                    style={{
                                      color: "#878a99",
                                      fontSize: "13px",
                                    }}
                                  >
                                    {item.subtitle}
                                  </p>
                                </div>
                                <div>
                                  <label className="sw798">
                                    <input
                                      className="notification-toggle-btn"
                                      type="checkbox"
                                      checked={item.status}
                                      onChange={() => handleToggle(item.id)}
                                    />
                                    <span className="ns598752 nr76"></span>
                                  </label>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer
        autoClose={2000}
        theme="colored"
        className="custom-toast-container"
        toastStyle={{
          background: "#1E293B",
          color: "#fff",
          borderRadius: "5px",
          border: "1px solid #334155",
          fontSize: "14px",
        }}
      />
    </div>
  );
};

export default Pages_Profile_Settings;
