/* eslint-disable react/prop-types */

const Card = ({description,title}) => {
  return (
    <div
    className="col-md-6 col-xl-6 py-4"
    //   data-aos="fade-right"
    //   data-aos-duration={1000}
  >
    <div className="support__card global__white Event__card ">
      <div className="">
        <h3 className="support__card-heading global__heading">
        {title}
        </h3>
        <p className="support__card-desc global__desc mt-3 mb-0 text-start" dangerouslySetInnerHTML={{ __html:description }} />
      </div>
    </div>
  </div>
  )
}

export default Card
