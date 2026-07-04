import React, {useContext} from 'react'
import { LayoutChangeContext } from "../context/LayoutChange";
import Topbar from '../components/Topbar';
import { MdKeyboardArrowDown } from 'react-icons/md';
import Myportfoliachart from '../components/MyPortfolioChart';
import bitcoin from "./../assets/btc.svg"
import eth from "./../assets/eth.svg"
import ltc from "./../assets/ltc.svg"
import dash from "./../assets/dash.svg"
import { RiArrowDownCircleFill, RiArrowDownSFill, RiArrowUpCircleFill, RiArrowUpSFill, RiMoneyDollarCircleFill } from "react-icons/ri";
import { CountUp } from "use-count-up";
import MarketGraph from '../components/MarketGraphChart';
import CryptoCard from '../components/CryptoCard';

const Crypto = () => {
  const { layout } = useContext(LayoutChangeContext);
  const data_no_1 = [
    {
        id:1,
        img: bitcoin,
        name: "Bitcoin",
        item_bg: "#405189",
        item: "BTC",
        item_point: "BTC 0.00584875",
        item_amount: "$19,405.12",
    },
    {
        id:2,
        img: eth,
        name: "Ethereum",
        item_bg: "#299cdb",
        item: "ETH",
        item_point: "ETH 2.25842108",
        item_amount: "$40552.18",
    },
    {
        id:3,
        img: ltc,
        name: "Litecoin",
        item_bg: "#f7b84b",
        item: "LTC",
        item_point: "LTC 10.58963217",
        item_amount: "$15824.58",
    },
    {
        id:4,
        img: dash,
        name: "Dash",
        item_bg: "#0ab39c",
        item: "DASH",
        item_point: "DASH 204.28565885",
        item_amount: "$30635.84",
    },
  ]
  const data_no_2 = [
    {
        id:1,
        icon: <RiMoneyDollarCircleFill color='#405189' size={23}/>,
        text: "TOTAL INVESTED",
        amount: "$2,390.68",
        arrow: <RiArrowUpSFill size={13}/>,
        percentage: "6.24 %",
    },
    {
        id:2,
        icon: <RiArrowUpCircleFill color='#405189' size={23}/>,
        text: "TOTAL CHANGE",
        amount: "$19,523.25",
        arrow: <RiArrowUpSFill size={13}/>,
        percentage: "3.67 %",
    },
    {
        id:3,
        icon: <RiArrowDownCircleFill  color='#405189' size={23}/>,
        text: "DAY CHANGE",
        amount: "$14,799.44",
        arrow: <RiArrowDownSFill size={13}/>,
        percentage: "4.80 %",
    },
  ]

  return (
    <div className="analytics-main-bg">
    <div className={`${layout === "horizontal" ? "container" : ""}`}>
      <Topbar heading={"Crypto"} last={"Crypto"} />
      <div className='p-4'>
        <div className='d-flex gap-4 njvahfua8fja'>
            <div className='shadow-sm rounded-1 takreeban-bg p-3 uiotakjv'>
                <div className="d-flex align-items-center justify-content-between">
                    <h6 className='mb-0 home-sec-2-box-h5'>My Portfolio</h6>
                    <button className='py-1 px-2 rounded-1 border-0 parogress border-0' style={{fontSize:"12px"}}>
                        BTC <MdKeyboardArrowDown />
                    </button>
                </div>
                <div className='d-flex justify-content-center py-4'>
                    <Myportfoliachart/>
                </div>
                <div className="d-flex flex-column">
                    {
                        data_no_1.map((item)=>{
                            return <div key={item.id} className='d-flex align-items-start justify-content-between py-2 px-1 border-e9ebec'>
                            <div className='d-flex align-items-start gap-1'>
                                <div className='rounded-circle p-1 bg-f3f6f9 d-flex align-items-center justify-content-center'>
                                    <img src={item.img} width={25} alt="" />
                                </div>
                                <div className='d-flex flex-column justify-content-center gap-1'>
                                    <p className='mb-0 home-sec-2-box-h5 font-weight-401' style={{fontSize:"13.5px"}}>{item.name}</p>
                                    <p className='mb-0 d-flex align-items-center gap-1'>
                                        <p className='mb-0 p-1 rounded-circle' style={{background:item.item_bg}}></p>
                                        <span className='fs-13 color-878a99'>{item.item}</span>
                                    </p>
                                </div>
                            </div>
                            <div className='d-flex flex-column justify-content-center gap-1'>
                            <p className='mb-0 home-sec-2-box-h5 fs-13 font-weight-401'>{item.item_point}</p>
                            <p className='mb-0 align-self-end' style={{fontSize:"12.5px", color:"#0ab39c"}}>{item.item_amount}</p>
                            </div>
                        </div>
                        })
                    }
                </div>
            </div>
            <div className="d-flex flex-column gap-5 nvjayujgk258">
                <div className='d-flex flex-wrap gap-4'>
                    {
                        data_no_2.map((item)=>{
                            return <div key={item.id} className='shadow-sm rounded-1 d-flex align-items-end justify-content-between takreeban-bg p-3 uiat81jr'>
                            <div className='d-flex align-items-center gap-3'>
                                <div className='rounded-circle d-flex align-items-center justify-content-center bg-f3f6f9' style={{padding:"12px"}}>
                                    {item.icon}
                                </div>
                                <div className='d-flex flex-column justify-content-center'>
                                        <p className='mb-0 fw-semibold color-878a99' style={{ fontSize:"12px"}}>{item.text}</p>
                                        <p className='mb-0 home-sec-2-box-h5 font-weight-401' style={{fontSize:"19.5px",}}>{item.amount}</p>
                                    </div>
                            </div>
                            <div className={`d-flex align-items-center justify-content-center gap-1 rounded-1 px-1  fw-semibold ${item.id===3? "stuck-status": "dealwon-status"}`}>
                                {item.arrow}
                                <p className='mb-0'style={{fontSize:"9.5px"}}>{item.percentage}</p>
                            </div>
                        </div>
                        })
                    }
                </div>
                <div className='shadow-sm rounded-1 takreeban-bg'>
              <div className="d-flex align-items-center justify-content-between p-3">
                <h6 className="mb-0 home-sec-2-box-h5">Revenue</h6>
                <div className="d-flex gap-1">
                  <p className="chart-top-boxes">ALL</p>
                  <p className="chart-top-boxes">1M</p>
                  <p className="chart-top-boxes">6M</p>
                  <p className="chart-top-boxes-last">IY</p>
                </div>
              </div>
              <div className="d-flex align-items-center flex-wrap i0-ravjk chart-second-div justify-content-between pe-4">
                <div className='d-flex p-4 justify-content-between'>
                    <div className='d-flex flex-column flex-md-row gap-4'>
                        <h5 className='mb-0 home-sec-2-box-h5'>0.014756</h5>
                        <p className='d-flex align-items-center gap-2 mb-0 font-weight-401'>
                            <span className='fs-13 color-878a99' >$75.69</span>
                            <span style={{fontSize:"11px", color:"#0ab39c"}}>+1.99%</span>
                        </p>
                        <p className='d-flex align-items-center gap-2 mb-0 font-weight-401'>
                            <span className='fs-13 color-878a99'>High</span>
                            <span style={{fontSize:"11px",}} className='black-d6d6d6'>0.014578</span>
                        </p>
                        <p className='d-flex align-items-center gap-2 mb-0 font-weight-401'>
                            <span className='fs-13 color-878a99'>Low</span>
                            <span style={{fontSize:"11px",}} className='black-d6d6d6'>0.0175489</span>
                        </p>
                    </div>
                </div>
                <div className='d-flex flex-column flex-md-row gap-4 gap-md-5'>
                    <div className='d-flex flex-column align-items-end gap-1'>
                        <p className='mb-0 fs-13 color-878a99 font-weight-401'>Total Balance</p>
                        <p className='mb-0 font-weight-401'>$72.8k</p>
                    </div>
                    <div className='d-flex flex-column align-items-end gap-1'>
                        <p className='mb-0 fs-13 color-878a99 font-weight-401'>Profit</p>
                        <p className='mb-0 font-weight-401' style={{color:"#0ab39c"}}>+$49.7k</p>
                    </div>
                    <div className='d-flex flex-column align-items-end gap-1'>
                        <p className='mb-0 fs-13 color-878a99 font-weight-401'>Loss</p>
                        <p className='mb-0 font-weight-401' style={{color:"#f06553"}}>-$23.1k
                        </p>
                    </div>
                </div>
            </div>
            <div>
                <MarketGraph/>
            </div>
                </div>
            </div>
        </div>
      </div>
      <div className='pb-4 px-4'>
        <div className='d-flex gap-4'>
            <CryptoCard/>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Crypto
