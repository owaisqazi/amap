/* eslint-disable react/prop-types */
function Hero({sectionData}) {

  
  return (
    <div>
      <header className="hero">
        <div className="container p-sm-0">
          <div className="row align-items-center justify-content-between">
            <div className="col-12 col-md-7 col-lg-6">
              {/* <h1 className="global__title global__title-dark">
              Alliance for Moorish-American Progress
              </h1> */}
              <div dangerouslySetInnerHTML={{ __html: sectionData?.title || "" }} />
              <p className="global__desc">
{sectionData?.description || ''}              </p>
              <a href="/about" className="global__btn">
               Learn More
                <i className="fa-solid fa-arrow-up-long global__btn-arrow" />
              </a>
            </div>
            <div className="col-12 col-md-5 p-0 text-end d-none d-md-block position-relative">
              <img
                className="img-fluid"
                src={sectionData?.image_url || ''}
                alt="image"
              />
              <div className="hero__hand">
                <img
                  className="img-fluid"
                  src="assets/img/hand-fist2.png"
                  alt="hand image"
                />
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

export default Hero;
