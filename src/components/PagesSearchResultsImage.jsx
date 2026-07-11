import React from "react";
import img_1 from "./../assets/fap.jpg";
import img_2 from "./../assets/fap2.jpg";
import img_3 from "./../assets/fap3.jpg";
import img_4 from "./../assets/gh.jpg";
import img_5 from "./../assets/gh4.jpg";
import img_6 from "./../assets/gh_2.jpg";
import img_7 from "./../assets/pp_3.jpg";
import img_8 from "./../assets/pp_2.jpg";
import img_9 from "./../assets/gh_1.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
const PagesSearchResultsImage = () => {
  const data = [
    {
      id: 1,
      img: img_1,
      text: "Bootstrap",
    },
    {
      id: 2,
      img: img_2,
      text: "Website",
    },
    {
      id: 3,
      img: img_3,
      text: "Responsive",
    },
    {
      id: 4,
      img: img_4,
      text: "Design",
    },
    {
      id: 5,
      img: img_5,
      text: "eCommerce",
    },
    {
      id: 6,
      img: img_6,
      text: "Templates",
    },
    {
      id: 7,
      img: img_7,
      text: "Admin Panala",
    },
    {
      id: 8,
      img: img_8,
      text: "Simple",
    },
    {
      id: 9,
      img: img_9,
      text: "Dark",
    },
  ];
  return (
    <div>
      <div className="d-flex gap-3">
        <Swiper spaceBetween={12} slidesPerView="auto">
          {data.map((item) => (
            <SwiperSlide key={item.id} style={{ width: "fit-content" }}>
              <div className="d-flex align-items-center gap-2 location-heading-parent rounded-1 p-2 mt-3">
                <img
                  src={item.img}
                  className="rounded-1 auja184ja"
                  alt={item.text}
                />
                <p className="mb-0 fs-13 text-nowrap font-weight-401" style={{color:"#405189"}}>{item.text}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default PagesSearchResultsImage;
