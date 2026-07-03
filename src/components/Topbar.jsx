import React, { useContext } from 'react'
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { LayoutChangeContext } from '../context/LayoutChange';

const Topbar = ({heading, last}) => {
    const { layout } = useContext(LayoutChangeContext);
  return (
    <div>
      <div
          className={`d-flex justify-content-between paokfja gap-2 gap-lg-0 px-4 pages-1-section align-items-center py-2 ${
            layout === "horizontal" ? "" : "shadow-sm"
          }`}
          style={{
            backgroundColor: layout === "horizontal" ? "transparent" : "",
          }}
        >
          <p className="mb-0 text-uppercase fw-semibold analytic-text-1-sec">{heading}</p>
          <div
            className="d-flex algin-items-center gap-2"
            style={{ fontSize: "13.8px" }}
          >
            <p className="mb-0 d-n-t">Dashboard</p>
            <p className="mb-0 a-s-1-l-t">
              <MdOutlineKeyboardArrowRight />
            </p>
            <p className="mb-0 a-s-1-l-t text-capitalize">{last}</p>
          </div>
        </div>
    </div>
  )
}

export default Topbar
