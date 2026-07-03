import React from "react";
import { IoIosHeart } from "react-icons/io";
import { RiPriceTag3Fill, RiAuctionFill } from "react-icons/ri";
import { Link } from "react-router-dom";

const NftProductCard = ({ nftCard }) => {
  return (
    <>
      <div
        key={nftCard.id}
        className="rounded-1 shadows-sm takreeban-bg w-100 pb-2 iarnvaoplknmf"
      >
        <div className="position-relative a8tivkaif overflow-hidden">
          <img src={nftCard.img} alt="" className="img-fluid w-100" />

          <div className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center overlay-apoumkfa">
            <button
              className="rounded-1 border-0 text-white d-flex align-items-center gap-2 px-4 py-2"
              style={{ backgroundColor: "#099885" }}
            >
              <RiAuctionFill size={14} />
              Place Bid
            </button>
          </div>
        </div>
        <div
          className="d-flex w-100 align-items-start justify-content-between px-3 border-e9ebec"
          style={{ marginTop: "10px" }}
        >
          <div className="w-100 d-flex gap-1 flex-column align-items-start">
            <div className="w-100 d-flex align-items-start gap-1 justify-content-between">
              <Link to="/nft-item-details" style={{textDecoration:"none"}}>
              <p
                style={{
                  fontSize: "15px",
                  fontWeight: "401",
                }}
                className="mb-0 text-truncate nsananvakn text-start"
              >
                {nftCard.name}
              </p>
              </Link>

              <div className="d-flex align-items-center gap-1 pt-1">
                <IoIosHeart color="#f06548" size={14} />
                <p
                  className="mb-0"
                  style={{ fontSize: "12px", fontWeight: "450" }}
                >
                  {nftCard.likes}
                </p>
              </div>
            </div>
            <p
              style={{
                color: "#a2a4b0",
                fontSize: "12.5px",
              }}
            >
              {nftCard.type}
            </p>
          </div>
        </div>
        <div
          className="d-flex justify-content-between align-items-center pb-2 mt-3 px-3"
          style={{ fontSize: "13px" }}
        >
          <div className="d-flex align-items-center gap-1">
            <RiPriceTag3Fill color="#f7b84b" />
            <p className="mb-0">
              <span>Highest</span>{" "}
              <span style={{ fontWeight: "401" }}>{nftCard.highest}</span>
            </p>
          </div>
          <p className="mb-0" style={{ color: "#516194", fontWeight: "401" }}>
            {nftCard.eth}
          </p>
        </div>
      </div>
    </>
  );
};

export default NftProductCard;
