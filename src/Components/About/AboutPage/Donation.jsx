/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";

export default function Donation({ sectionData }) {
  // const donation =
  //   sectionData?.homeDynamic?.find((e) => e?.section === "about us") || {};

  return (
    <div className="donation global__py" id="about-us1">
      <div className="container p-sm-0">
        <div className="row align-items-center justify-content-between">
          <div
            className="col-12 col-md-9 col-lg-5"
            // data-aos="fade-right"
            // data-aos-duration={1000}
          >
            <div dangerouslySetInnerHTML={{ __html: sectionData?.title || "" }} />
            {/* <h2 className="donation__heading global__heading">
            Who Are We?
            </h2> */}
            <p className="donation__desc global__desc mb-3">
              {sectionData?.description || ''}{" "}
            </p>
            <p className="donation__desc global__desc m-0"></p>
            <div className="donation__mt">
              <div className="">
                <Link
                  to="/goals-objectives"
                  className="donation__btn global__btn m-0"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
          <div
            className="col-6 d-none d-lg-block position-relative"
            // data-aos="fade-left"
            // data-aos-duration={1000}
          >
            <div className="donation__img d-flex justify-content-center">
              <img className="img-fluid" src={sectionData?.image_url || ''} alt="image" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
