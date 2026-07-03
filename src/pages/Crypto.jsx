import React, {useContext} from 'react'
import { LayoutChangeContext } from "../context/LayoutChange";
import Topbar from '../components/Topbar';
import { MdKeyboardArrowDown } from 'react-icons/md';
import Myportfoliachart from '../components/MyPortfolioChart';
import bitcoin from "./../assets/btc.svg"
import eth from "./../assets/eth.svg"

const Crypto = () => {
  const { layout } = useContext(LayoutChangeContext);
  return (
    <div className="analytics-main-bg">
    <div className={`${layout === "horizontal" ? "container" : ""}`}>
      <Topbar heading={"Crypto"} last={"Crypto"} />
      <div className='p-4'>
        <div className='d-flex flex-column flex-lg-row gap-4'>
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
                    <div className='d-flex align-items-start justify-content-between py-2 px-1 border-e9ebec'>
                        <div className='d-flex align-items-start gap-1'>
                            <div className='rounded-circle p-1 bg-f3f6f9 d-flex align-items-center justify-content-center'>
                                <img src={bitcoin} width={25} alt="" />
                            </div>
                            <div className='d-flex flex-column justify-content-center gap-1'>
                                <p className='mb-0 home-sec-2-box-h5' style={{fontSize:"13.5px",fontWeight:"401"}}>Bitcoin</p>
                                <p className='mb-0 d-flex align-items-center gap-1'>
                                    <p className='mb-0 p-1 rounded-circle' style={{background:"#405189"}}></p>
                                    <span style={{fontSize:"13px", color:"#878a99"}}>BTC</span>
                                </p>
                            </div>
                        </div>
                        <div className='d-flex flex-column justify-content-center gap-1'>
                        <p className='mb-0 home-sec-2-box-h5' style={{fontSize:"13px",fontWeight:"401"}}>BTC 0.00584875</p>
                        <p className='mb-0 align-self-end' style={{fontSize:"12.5px", color:"#0ab39c"}}>$19,405.12</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Crypto
