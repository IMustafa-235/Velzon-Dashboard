import React, { useContext, useState } from "react";
import { LayoutChangeContext } from "../context/LayoutChange";
import Topbar from "../components/Topbar";
import { AiOutlineShopping } from "react-icons/ai";
import { RiArrowLeftDownFill, RiArrowRightUpFill, RiFundsLine } from "react-icons/ri";
import MarketGraph from "../components/MarketGraphChart";
import { LuArrowUpRight } from "react-icons/lu";
import MarketsDtaTable from "../components/MarketsDtaTable";

const Crypto_Buy_Sell = () => {
    const { layout } = useContext(LayoutChangeContext);
    const [buy, setBuy] = useState(true);
    const [sell, setSell] = useState(false);
    const data_no_1 = [
        {
            id:1,
            type: "Total Buy",
            number: "$243",
            k: ".10k",
            icon: <AiOutlineShopping size={25} color="#f06548"/>,
        },
        {
            id:2,
            type: "Total Sell",
            number: "$658",
            k: ".00k",
            icon: <RiFundsLine size={25} color="#299cdb"/>,
        },
        {
            id:3,
            type: "Today's Buy",
            number: "$104",
            k: ".85k",
            icon: <RiArrowLeftDownFill size={25} color="#f7b84b"/>,
        },
        {
            id:4,
            type: "Today's Sell",
            number: "$87",
            k: ".35k",
            icon: <RiArrowRightUpFill size={25} color="#0ab39c"/>,
        },
    ]
  return (
    <div className="analytics-main-bg">
      <div className={`${layout === "horizontal" ? "container" : ""}`}>
        <Topbar heading={"BUY & SELL"} last={"Buy & Sell"} />
        <div className="p-4 d-flex gap-4 flex-wrap">
            {
                data_no_1.map((item)=>{
                    return  <div key={item.id} className="takreeban-bg rounded-1 shadow-sm p-3 uacakuakmvlauq">
                    <div className="d-flex justify-content-between align-items-start">
                        <div className="d-flex flex-column gap-3 justify-content-center">
                            <p className="mb-0 fs-13 color-878a99 font-weight-401">{item.type}</p>
                            <div className="d-flex align-items-end">
                            <h4 className="mb-0 home-sec-2-box-h5">{item.number}</h4>
                            <span className="color-878a99 fs-13 font-weight-401">{item.k}</span>
                            </div>
                        </div>
                        <div className={`d-flex align-items-center justify-content-center rounded-1 ${item.type==="Total Buy" ?"oganga" : item.type==="Total Sell"? "jfamaajf" : item.type==="Today's Buy"? "gjapvm" : "fkpajf" }`} style={{padding:"12px"}}>
                            {item.icon}
                        </div>
                    </div>
                </div>
                })
            }
        </div>
        <div className="d-flex flex-wrap gap-4 px-4">
        <div className="shadow-sm rounded-1 takreeban-bg auptlnv0-arkv">
                <div className="d-flex align-items-center justify-content-between p-3">
                  <h6 className="mb-0 home-sec-2-box-h5">Market Graph</h6>
                  <div className="d-flex gap-1">
                    <p className="chart-top-boxes rounded-1">1H</p>
                    <p className="chart-top-boxes rounded-1">7D</p>
                    <p className="chart-top-boxes rounded-1">1M</p>
                    <p className="chart-top-boxes rounded-1">IY</p>
                    <p className="chart-top-boxes-last rounded-1">ALL</p>
                  </div>
                </div>
                <div className="d-flex align-items-center justify-content-center flex-wrap flex-column flex-md-row chart-second-div justify-content-between pe-4 px-4 py-3 gap-4 gap-md-0">
                  <div className="d-flex justify-content-between ms-5 ms-md-0">
                    <div className="d-flex flex-column justify-content-center gap-2">
                        <div className="d-flex align-items-end">
                            <h5 className="mb-0 home-sec-2-box-h5">$46,959.</h5>
                            <span className="fs-13 color-878a99 font-weight-401">00</span>
                        </div>
                        <div className="d-flex align-items-center gap-1">
                            <span className=" color-878a99 font-weight-401 fs-13">BITCOIN (BTC)</span>
                            <div className="rounded-1 px-1 d-flex align-items-center justify-content-center fkpajf gap-1 fw-semibold">
                                <LuArrowUpRight size={11} />
                                <span style={{fontSize:"9px"}}>2.15%</span>
                            </div>
                        </div>
                    </div>
                  </div>
                  <div className="d-flex nvalk1489hvs gap-4 gap-md-5">
                    <div className="d-flex flex-column align-items-end gap-1">
                      <p className="mb-0 fs-13 color-878a99 font-weight-401">
                      High
                      </p>
                      <p className="mb-0 font-weight-401" style={{ color: "#0ab39c" }}>$28,722.76</p>
                    </div>
                    <div className="d-flex flex-column align-items-end gap-1">
                      <p className="mb-0 fs-13 color-878a99 font-weight-401">
                      Low
                      </p>
                      <p
                        className="mb-0 font-weight-401"
                        style={{ color: "#f06548" }}
                      >
                        $68,789.63
                      </p>
                    </div>
                    <div className="d-flex flex-column align-items-end gap-1">
                      <p className="mb-0 fs-13 color-878a99 font-weight-401">
                      Market Volume
                      </p>
                      <p
                        className="mb-0 font-weight-401"
                        style={{ color: "#f06553" }}
                      >
                       $888,411,910
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <MarketGraph />
                </div>
              </div>
              <div className="aygahv_af py-2 rounded-1 shadow-sm takreeban-bg">
              <div className="d-flex pt-1">
                <p
                  className={`px-3 pb-2 pt-1 mb-0 fs-13 font-weight-401 w-100 text-center ${
                    buy ? "autyat97" : ""
                  }`}
                  onClick={() => {
                    setBuy(true);
                    setSell(false);
                  }}
                  style={{ color: "#405189", cursor: "pointer" }}
                >
                  Buy
                </p>
                <p
                  className={`px-3 pb-2 pt-1 mb-0 fs-13 font-weight-401 w-100 text-center ${
                    sell ? "autyat97" : ""
                  }`}
                  onClick={() => {
                    setBuy(false);
                    setSell(true);
                  }}
                  style={{ color: "#405189", cursor: "pointer" }}
                >
                  Sell
                </p>
              </div>
            <div
              className="d-flex align-items-center justify-content-between introcall-status px-3"
              style={{ padding: "14px 0px" }}
            >
              <p
                className="mb-0 fs-13 font-weight-401"
                style={{ color: "#f26548" }}
              >
                Buy Coin
              </p>
              <p className="d-flex align-items-center mb-0 fs-13 font-weight-401">
                <span style={{ color: "#f7b84b" }}>USD Balance : </span>
                <span className="ms-1 revenue-text">$12,426.07</span>
              </p>
            </div>
            <div className="d-flex gap-4 px-3 mt-3">
              <div className="d-flex flex-column justify-content-center gap-2 w-100">
                <p className="mb-0 fs-13 font-weight-401 revenue-text ">
                  Currency :
                </p>
                <select
                  class="form-select yrugnvafj rounded-1 py-2 takreeban-bg black-d6d6d6 revenue-text"
                  aria-label="Default select example"
                >
                  <option selected>BTC</option>
                  <option value="1">ETH</option>
                  <option value="2">LTC</option>
                </select>
              </div>
              <div className="d-flex flex-column justify-content-center gap-2 w-100">
                <p className={`mb-0 fs-13 font-weight-401 revenue-text text-nowrap`}>
                  Payment Method :
                </p>
                <select
                  class={`form-select yrugnvafj rounded-1 py-2 takreeban-bg black-d6d6d6 revenue-text`}
                  aria-label="Default select example"
                >
                  <option selected>Wallet Balance</option>
                  <option value="1">Credit / Debit Card</option>
                  <option value="2">PayPal</option>
                  <option value="3">Payoneer</option>
                </select>
              </div>
            </div>
            <div className="d-flex px-3 mt-3">
              <div className="py-2 px-3 revenue-text fs-13 uarnvcuf">
                Amount
              </div>
              <input
                type="text"
                placeholder="0"
                className="yrugnvafj vkjldsaajf px-3 py-2 takreeban-bg black-d6d6d6 revenue-text w-100"
              />
            </div>
            <div className="d-flex px-3 mt-3">
              <div className="py-2 px-3 revenue-text fs-13 uarnvcuf">Price</div>
              <input
                type="text"
                placeholder="2.045585"
                className="yrugnvafj ja90mca px-3 py-2 takreeban-bg black-d6d6d6 revenue-text w-100"
              />
              <div className="py-2 px-3 revenue-text fs-13 fajmja">$</div>
            </div>
            <div className="d-flex px-3 mt-3">
              <div className="py-2 px-3 revenue-text fs-13 uarnvcuf">Total</div>
              <input
                type="text"
                placeholder="2700.16"
                className="yrugnvafj vkjldsaajf px-3 py-2 takreeban-bg black-d6d6d6 revenue-text w-100"
              />
            </div>
            <div
              className="my-4 d-flex flex-column justify-content-center px-3"
              style={{ gap: "10px" }}
            >
              <div className="d-flex justify-content-between align-items-center">
                <p className="mb-0 fs-13 revenue-text">
                  <span>Transaction Fees</span>
                  <span
                    className="ms-1 color-878a99"
                    style={{ fontSize: "11.5px" }}
                  >
                    (0.05%)
                  </span>
                </p>
                <p className="mb-0 fs-13 font-weight-401 home-sec-2-box-h5">
                  $1.08
                </p>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <p className="mb-0 fs-13 revenue-text">
                  <span>Minimum Received</span>
                  <span
                    className="ms-1 color-878a99"
                    style={{ fontSize: "11.5px" }}
                  >
                    (2%)
                  </span>
                </p>
                <p className="mb-0 fs-13 font-weight-401">$7.85</p>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <p className="mb-0 fs-13 revenue-text">
                  <span>Estimated Rate</span>
                </p>
                <p className="mb-0 fs-13 font-weight-401 home-sec-2-box-h5">
                  1 BTC - $34572.OO
                </p>
              </div>
            </div>
            <div className="px-3">
              <button
                className={`rounded-1 text-white border-0 w-100 py-2 fs-13 ${buy?"d-block":"d-none"}`}
                style={{ background: "#405189" }}
              >
                Buy Coin
              </button>
              <button
                className={`rounded-1 text-white border-0 w-100 py-2 fs-13 ${sell?"d-block":"d-none"}`}
                style={{ background: "#f06548" }}
              >
                Sell Coin
              </button>
            </div>
          </div>
        </div>
        <div className="px-4 py-4">
        <MarketsDtaTable/>
        </div>
     </div>
    </div>
  )
}

export default Crypto_Buy_Sell
