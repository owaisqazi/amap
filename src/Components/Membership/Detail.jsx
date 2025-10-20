/* eslint-disable react/prop-types */
export default function Detail({Title,SubTitle,data}) {
  const items=data?.map((items)=>(items)) ||[] 
    return (
      <div className="donation global__py">
        <div className="container p-sm-0">
          <div className="row align-items-center justify-content-between">
            <div
              className="col-12 col-md-9 col-lg-5"
              // data-aos="fade-right"
              // data-aos-duration={1000}
            >
              <h3 className="global__text">{Title}</h3>
              <h2 className="donation__heading global__heading">
             {SubTitle} {items[0]?.title}
              </h2>
              <p className="donation__desc global__desc mb-3">
              {items[0]?.description}</p>
            </div>
            <div
              className="col-6 d-none d-lg-block position-relative"
              // data-aos="fade-left"
              // data-aos-duration={1000}
            >
              <div className="donation__img d-flex justify-content-center">
                <img
                  className="img-fluid donation__img-shape"
                  src={`https://amap.dev-hi.xyz/storage/section/${items[0]?.image}`}
                  alt="image"
                />
                <img
                  className="img-fluid"
                  src={`https://amap.dev-hi.xyz/storage/section/${items[0]?.image}`}
                  alt="image"
                />
              </div>
              <img
                className="donation__element2"
                src="assets/img/element.png"
                alt="image"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }
  