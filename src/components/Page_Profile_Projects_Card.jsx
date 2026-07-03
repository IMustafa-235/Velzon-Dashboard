import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import img_3 from "./../assets/chashme_wali_larki.jpg";
import img_1 from "./../assets/ping-imgg.jpg";
import img_2 from "./../assets/n_m_4.png";
import img_4 from "./../assets/n_m_2.png";
import { useRef } from "react";

const Profile_ProjectCard = () => {
  const profileData = [
    {
      id: 1,
      projectName: "ABC Project Customization",
      lastUpdate: "4 hr Ago",
      status: "In Progress",
      members: [img_1, img_3, img_2, img_4  ],
      border: "#0ab39c"
    },
    {
      id: 2,
      projectName: "E-Commerce Dashboard",
      lastUpdate: "2 hr Ago",
      status: "Completed",
      members: [img_4, img_2,],
      border: "#f06548"
    },
    {
      id: 3,
      projectName: "Brand Logo Design",
      lastUpdate: "2 hr Ago",
      status: "Inprogress",
      members: [img_3,],
      border: "#299cdb"
    },
    {
      id: 4,
      projectName: "Project Update",
      lastUpdate: "4 hr Ago",
      status: "Completed",
      members: [img_1, img_3],
      border: "#f7b84b"
    },
    {
      id: 5,
      projectName: "Chat App",
      lastUpdate: "1 hr Ago",
      status: "Inprogress",
      members: [img_1, img_3, img_2],
      border: "#f06548"
    },
  ];
  const swiperRef = useRef();

  return (
    <>
      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        loop={true}
        autoplay={{
          delay: 10000,
          disableOnInteraction: false,
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          992: {
            slidesPerView: 3,
          },
        }}
        className="mySwiper"
      >
        {profileData.map((elemItem) => (
          <SwiperSlide key={elemItem.id}>
            <div className="tuuwtjghw p-4 d-flex flex-column justify-content-center gap-4 rounded-1 location-heading-parent" style={{borderLeft: `3px solid ${elemItem.border}`}}>
              <div className="d-flex justify-content-between align-items-start">
                <div className="flex-grow-1">
                  <p
                    className="mb-0 text-truncate a7taijg text-start"
                    style={{ fontSize: "13.5px", fontWeight: "401" }}
                  >
                    {elemItem.projectName}
                  </p>

                  <p
                    className="mb-0 text-truncate text-start"
                    style={{ fontSize: "13px" }}
                  >
                    <span style={{ color: "#878a99" }}>Last Update : </span>
                    <span style={{ fontWeight: "401" }}>
                      {elemItem.lastUpdate}
                    </span>
                  </p>
                </div>

                <div
                  className={`d-flex align-items-center justify-content-center px-2 rounded-1 ${elemItem.status === "Completed" ? "dealwon-status": "introcall-status"}`}
                  style={{ fontSize: "11px", fontWeight: "401" }}
                >
                  {elemItem.status}
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <p
                  className="mb-0"
                  style={{
                    color: "#878a99",
                    fontWeight: "401",
                    fontSize: "12px",
                  }}
                >
                  Members :
                </p>

                <div className="d-flex">
                  {elemItem.members.map((user, index) => (
                    <img
                      key={index}
                      src={user}
                      className="rounded-circle uanakof"
                      alt=""
                    />
                  ))}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};

export default Profile_ProjectCard;
