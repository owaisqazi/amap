/* eslint-disable react/prop-types */

import React from "react"

const Card = ({title,description}) => {
  return (
    <div
    className="col-md-6 col-xl-4 pt-4"
    //   data-aos="fade-right"
    //   data-aos-duration={1000}
  >
    <div className="support__card global__white">
      {/* <div className="global__icon support__card-icon">
        <img
          src={image?image:"assets/img/cap-icon.svg"}
          alt="image"
          style={{ height: 32, width: 32 }}
        />
      </div> */}
      <div className="">
        <h3 className="support__card-heading global__heading">
        {title}
        </h3>
        <p className="support__card-desc global__desc mt-3 mb-0">
         {description}
        </p>
      </div>
    </div>
  </div>
  )
}

export default React.memo(Card)
