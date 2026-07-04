import React from 'react'
import MiniChart from '../components/CryptoCurrency';
import greeneth from "./../assets/greentc.svg"
import binance from "./../assets/bnb.svg"
import tether from "./../assets/tether.svg"
import neo from "./../assets/neo.svg"
import bitcoin from "./../assets/btc.svg"
import ltc from "./../assets/ltc.svg"
import dash from "./../assets/dash.svg"
import { HiDotsHorizontal } from "react-icons/hi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useRef } from "react";

const CryptoCard = () => {
    const data_no_3 = [
        {
          id: 1,
          img: bitcoin,
          name: "Bitcoin",
          amount: "$1,523,647",
          percentage: "+13.11%",
          type: "(BTC)",
          status: "plus",
          data: [42, 25, 30, 55, 12, 28, 14, 45],
        },
        {
          id: 2,
          img: ltc,
          name: "Litecoin",
          amount: "$2,145,687",
          percentage: "+15.08%",
          type: "(LTC)",
          status: "plus",
          data: [22, 35, 30, 55, 12, 28, 14, 45],
        },
        {
          id: 3,
          img: greeneth,
          name: "Ethereum",
          amount: "$3,312,870",
          percentage: "+08.57%",
          type: "(ETC)",
          status: "plus",
          data: [18, 44, 26, 38, 52, 21, 35, 47],
        },
        {
          id: 4,
          img: binance,
          name: "Binance",
          amount: "$1,820,045",
          percentage: "-09.21%",
          type: "(BNB)",
          status: "minus",
          data: [38, 28, 34, 20, 41, 32, 18, 39],
        },
        {
          id: 5,
          img: dash,
          name: "Dash",
          amount: "$9,458,153",
          percentage: "+12.07%",
          type: "(DASH)",
          status: "plus",
          data: [15, 29, 48, 24, 56, 33, 27, 40],
        },
        {
          id: 6,
          img: tether,
          name: "Tether",
          amount: "$5,201,458",
          percentage: "+14.99%",
          type: "(USDT)",
          status: "plus",
          data: [38, 20, 45, 31, 26, 49, 17, 36],
        },
        {
          id: 7,
          img: neo,
          name: "NEO",
          amount: "$6,147,957",
          percentage: "-05.07%",
          type: "(NEO)",
          status: "minus",
          data: [24, 41, 19, 53, 30, 22, 46, 34],
        },
      ];
      return (
        <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        loop={false}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1400: {
            slidesPerView: 5,
          },
        }}
      >
          {data_no_3.map((item) => (
            <SwiperSlide className='h-auto' key={item.id}>
              <div className="rounded-1 overflow-hidden shadow-sm p-3 takreeban-bg jaa09fukvca w-100 h-100">
                <div className="d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-2">
                    <div className="p-1 rounded-circle bg-f3f6f9">
                      <img src={item.img} className='aojfmvapjfmv' alt="" />
                    </div>
                    <p
                      className="mb-0 home-sec-2-box-h5 font-weight-401"
                      style={{ fontSize: "14px" }}
                    >
                      {item.name}
                    </p>
                  </div>
      
                  <HiDotsHorizontal size={17} color="#878a99" />
                </div>
      
                <div className="d-flex align-items-end justify-content-between">
                  <div className="d-flex flex-column gap-2 justify-content-center">
                    <h6 className="home-sec-2-box-h5 mb-0">{item.amount}</h6>
      
                    <p className="d-flex align-items-center gap-2 font-weight-401 mb-0">
                      <span
                        style={{
                          color: item.status === "plus" ? "#0bb39c" : "#f06548",
                        }}
                        className="fs-13"
                      >
                        {item.percentage}
                      </span>
      
                      <span
                        className="color-878a99"
                        style={{ fontSize: "11px" }}
                      >
                        {item.type}
                      </span>
                    </p>
                  </div>
      
                  <div className=" h-100">
                    <MiniChart
                      ailkjav={item.status}
                      aoiautkv={item.data}
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      );
}

export default CryptoCard
