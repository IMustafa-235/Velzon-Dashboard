import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { card_data } from "./NftCardData";
import NftProductCard from "./NftProductCard";

export default function App({ swiperRef }) {
  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={20}
      loop={true}
      autoplay={{
        delay: 2000,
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
      {card_data.map((item) => (
        <SwiperSlide key={item.id}>
          <NftProductCard nftCard={item} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
