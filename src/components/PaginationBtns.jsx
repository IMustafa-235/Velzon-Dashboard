import React from 'react'
import { RiArrowLeftLongLine, RiArrowRightLongLine } from 'react-icons/ri'

const PaginationBtns = () => {
  return (
    <div>
      <div className="d-flex align-items-center gap-1 justify-content-center pt-4 pb-3">
                  <button className="cart-pages-btn px-2 py-1 rounded-1">
                    <RiArrowLeftLongLine color="#878a99" size={13} />
                  </button>
                  <button
                    className="cart-pages-btn px-3 py-1 rounded-1"
                    style={{ backgroundColor: "#405189", color: "white" }}
                  >
                    1
                  </button>
                  <button className="cart-pages-btn px-3 py-1 rounded-1">
                    2
                  </button>
                  <button className="cart-pages-btn px-3 py-1 rounded-1">
                    3
                  </button>
                  <button className="cart-pages-btn px-3 py-1 rounded-1">
                    4
                  </button>
                  <button className="cart-pages-btn px-3 py-1 rounded-1">
                    5
                  </button>
                  <button className="cart-pages-btn px-2 py-1 rounded-1">
                    <RiArrowRightLongLine color="#878a99" size={13} />
                  </button>
                </div>
    </div>
  )
}

export default PaginationBtns
