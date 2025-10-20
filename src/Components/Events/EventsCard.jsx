/* eslint-disable react/prop-types */

import React from "react"
import { convertTo12HourFormat, FomratedDate } from "../../Utilities/DateFormat"

const EventsCard = ({title,date, start_time,end_time, Location}) => {
  return (
    <div
    className="col-md-6 col-xl-6 pt-4"
    //   data-aos="fade-right"
    //   data-aos-duration={1000}
  >
    <div className="support__card global__white Event__card">
      <div className="global__icon support__card-icon">
        <img
          src="assets/img/events.jpg"
          alt="image"
          style={{ height: 32, width: 32 }}
        />
      </div>
      <div className="">
        <h3 className="support__card-heading global__heading">
        {title}
        </h3>
        <p className="support__card-desc global__desc mt-3 mb-0">
         <span className="fw-bold">Date : {' '}</span>{FomratedDate(date)}
        </p>
        <p className="support__card-desc global__desc mt-3 mb-0">
        <span className="fw-bold">Event Timing  : {' '} </span>{convertTo12HourFormat(start_time)} to {convertTo12HourFormat(end_time)}
        </p>
      
        <p className="support__card-desc global__desc mt-3 mb-0">
        <span className="fw-bold">Location:</span>{Location}
        </p>
      </div>
    </div>
  </div>
  )
}

export default React.memo(EventsCard)
