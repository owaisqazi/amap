/* eslint-disable react/jsx-key */

import axios from "axios";
import SubCard from "./SubCard";
import { useEffect, useState } from "react";
function Nonprofitscription() {
  const [data, setData] = useState([]);

  const Nonprofitscription = () => {
    axios
      .get("https://amap.dev-hi.xyz/api/plans")
      .then(function (response) {
        console.log(response);
        setData(response?.data?.plans);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  useEffect(() => {
    Nonprofitscription();
  }, []);

  return (
    <div className="cases global__py pb-5" id="casess">
      <div className="container p-sm-0">
        <div className="row">
          <div className="col-12 col-md-9 col-lg-6 text-center m-auto">
            {/* <h3 className="global__text">Our cases</h3> */}
            <h2 className="global__heading">Non Member Ally Subscription Plan</h2>
          </div>
        </div>
        <div className="row">
        {data
            ?.filter((e) => e?.status === "non member ally")
            .map((e, index) => (
              <SubCard key={index} data={e} />
            ))}

          {/* <Swiper
              spaceBetween={30}
              centeredSlides={true}
              navigation={{
                prevEl: ".owl-prev",
                nextEl: ".owl-next",
              }}
              ref={swiperRef}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
            //   navigation={true}
              modules={[Autoplay, Pagination, Navigation]}
              className="mySwiper"
            >
              <div
                className="global__arrow global__arrow-right justify-content-start slick-arrow"
                style={{ display: "flex" }}
              >
                <i className="fa-solid fa-arrow-right global__arrow-default" />
              </div>

              <SwiperSlide style={{ display: "flex" }}>
                <div className="card cases__card">
                  <div className="cases__card-img">
                    <a href="single-cases.html">
                      <img
                        className="img-fluid w-100"
                        src="/public/assets/img/img-1.png"
                        alt="image"
                      />
                    </a>
                    <h4 className="cases__card-tag">health</h4>
                  </div>
                  <div className="card-body px-4">
                    <div className="d-flex">
                      <img
                        className="cases__card-i"
                        src="/public/assets/img/location.svg"
                        alt="icon"
                      />
                      <span className="cases__card-location">South Africa</span>
                    </div>
                    <div className="">
                      <a href="single-cases.html" className="cases__card-title">
                        Providing health food for the children
                      </a>
                    </div>
                    <div className="cases__card-range">
                      <p className="global__desc m-0">Founded: 40.50%</p>
                      <div className="progress cases__card-progress">
                        <div
                          className="progress-bar cases__card-progress--bar"
                          role="progressbar"
                          style={{ width: "40%" }}
                          aria-valuenow={25}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        ></div>
                      </div>
                      <div className="cases__card-range--bottom">
                        <div className="d-flex align-items-center cases__card-range--bottom---m gap-2">
                          <img
                            className="cases__card-range--dollar"
                            src="/public/assets/img/box.svg"
                            alt="icon"
                          />
                          <span className="cases__card-range--price">
                            Rasied: $34,000
                          </span>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <img
                            className="cases__card-range--dollar"
                            src="/public/assets/img/dollar-s.svg"
                            alt="icon"
                          />
                          <span className="cases__card-range--price">
                            goal: $40,500
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card cases__card">
                  <div className="cases__card-img">
                    <a href="single-cases.html">
                      <img
                        className="img-fluid w-100"
                        src="/public/assets/img/img-1.png"
                        alt="image"
                      />
                    </a>
                    <h4 className="cases__card-tag">health</h4>
                  </div>
                  <div className="card-body px-4">
                    <div className="d-flex">
                      <img
                        className="cases__card-i"
                        src="/public/assets/img/location.svg"
                        alt="icon"
                      />
                      <span className="cases__card-location">South Africa</span>
                    </div>
                    <div className="">
                      <a href="single-cases.html" className="cases__card-title">
                        Providing health food for the children
                      </a>
                    </div>
                    <div className="cases__card-range">
                      <p className="global__desc m-0">Founded: 40.50%</p>
                      <div className="progress cases__card-progress">
                        <div
                          className="progress-bar cases__card-progress--bar"
                          role="progressbar"
                          style={{ width: "40%" }}
                          aria-valuenow={25}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        ></div>
                      </div>
                      <div className="cases__card-range--bottom">
                        <div className="d-flex align-items-center cases__card-range--bottom---m gap-2">
                          <img
                            className="cases__card-range--dollar"
                            src="/public/assets/img/box.svg"
                            alt="icon"
                          />
                          <span className="cases__card-range--price">
                            Rasied: $34,000
                          </span>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <img
                            className="cases__card-range--dollar"
                            src="/public/assets/img/dollar-s.svg"
                            alt="icon"
                          />
                          <span className="cases__card-range--price">
                            goal: $40,500
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card cases__card">
                  <div className="cases__card-img">
                    <a href="single-cases.html">
                      <img
                        className="img-fluid w-100"
                        src="/public/assets/img/img-1.png"
                        alt="image"
                      />
                    </a>
                    <h4 className="cases__card-tag">health</h4>
                  </div>
                  <div className="card-body px-4">
                    <div className="d-flex">
                      <img
                        className="cases__card-i"
                        src="/public/assets/img/location.svg"
                        alt="icon"
                      />
                      <span className="cases__card-location">South Africa</span>
                    </div>
                    <div className="">
                      <a href="single-cases.html" className="cases__card-title">
                        Providing health food for the children
                      </a>
                    </div>
                    <div className="cases__card-range">
                      <p className="global__desc m-0">Founded: 40.50%</p>
                      <div className="progress cases__card-progress">
                        <div
                          className="progress-bar cases__card-progress--bar"
                          role="progressbar"
                          style={{ width: "40%" }}
                          aria-valuenow={25}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        ></div>
                      </div>
                      <div className="cases__card-range--bottom">
                        <div className="d-flex align-items-center cases__card-range--bottom---m gap-2">
                          <img
                            className="cases__card-range--dollar"
                            src="/public/assets/img/box.svg"
                            alt="icon"
                          />
                          <span className="cases__card-range--price">
                            Rasied: $34,000
                          </span>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <img
                            className="cases__card-range--dollar"
                            src="/public/assets/img/dollar-s.svg"
                            alt="icon"
                          />
                          <span className="cases__card-range--price">
                            goal: $40,500
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide style={{ display: "flex" }}>
                <div className="card cases__card">
                  <div className="cases__card-img">
                    <a href="single-cases.html">
                      <img
                        className="img-fluid w-100"
                        src="/public/assets/img/img-1.png"
                        alt="image"
                      />
                    </a>
                    <h4 className="cases__card-tag">health</h4>
                  </div>
                  <div className="card-body px-4">
                    <div className="d-flex">
                      <img
                        className="cases__card-i"
                        src="/public/assets/img/location.svg"
                        alt="icon"
                      />
                      <span className="cases__card-location">South Africa</span>
                    </div>
                    <div className="">
                      <a href="single-cases.html" className="cases__card-title">
                        Providing health food for the children
                      </a>
                    </div>
                    <div className="cases__card-range">
                      <p className="global__desc m-0">Founded: 40.50%</p>
                      <div className="progress cases__card-progress">
                        <div
                          className="progress-bar cases__card-progress--bar"
                          role="progressbar"
                          style={{ width: "40%" }}
                          aria-valuenow={25}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        ></div>
                      </div>
                      <div className="cases__card-range--bottom">
                        <div className="d-flex align-items-center cases__card-range--bottom---m gap-2">
                          <img
                            className="cases__card-range--dollar"
                            src="/public/assets/img/box.svg"
                            alt="icon"
                          />
                          <span className="cases__card-range--price">
                            Rasied: $34,000
                          </span>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <img
                            className="cases__card-range--dollar"
                            src="/public/assets/img/dollar-s.svg"
                            alt="icon"
                          />
                          <span className="cases__card-range--price">
                            goal: $40,500
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card cases__card">
                  <div className="cases__card-img">
                    <a href="single-cases.html">
                      <img
                        className="img-fluid w-100"
                        src="/public/assets/img/img-1.png"
                        alt="image"
                      />
                    </a>
                    <h4 className="cases__card-tag">health</h4>
                  </div>
                  <div className="card-body px-4">
                    <div className="d-flex">
                      <img
                        className="cases__card-i"
                        src="/public/assets/img/location.svg"
                        alt="icon"
                      />
                      <span className="cases__card-location">South Africa</span>
                    </div>
                    <div className="">
                      <a href="single-cases.html" className="cases__card-title">
                        Providing health food for the children
                      </a>
                    </div>
                    <div className="cases__card-range">
                      <p className="global__desc m-0">Founded: 40.50%</p>
                      <div className="progress cases__card-progress">
                        <div
                          className="progress-bar cases__card-progress--bar"
                          role="progressbar"
                          style={{ width: "40%" }}
                          aria-valuenow={25}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        ></div>
                      </div>
                      <div className="cases__card-range--bottom">
                        <div className="d-flex align-items-center cases__card-range--bottom---m gap-2">
                          <img
                            className="cases__card-range--dollar"
                            src="/public/assets/img/box.svg"
                            alt="icon"
                          />
                          <span className="cases__card-range--price">
                            Rasied: $34,000
                          </span>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <img
                            className="cases__card-range--dollar"
                            src="/public/assets/img/dollar-s.svg"
                            alt="icon"
                          />
                          <span className="cases__card-range--price">
                            goal: $40,500
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card cases__card">
                  <div className="cases__card-img">
                    <a href="single-cases.html">
                      <img
                        className="img-fluid w-100"
                        src="/public/assets/img/img-1.png"
                        alt="image"
                      />
                    </a>
                    <h4 className="cases__card-tag">health</h4>
                  </div>
                  <div className="card-body px-4">
                    <div className="d-flex">
                      <img
                        className="cases__card-i"
                        src="/public/assets/img/location.svg"
                        alt="icon"
                      />
                      <span className="cases__card-location">South Africa</span>
                    </div>
                    <div className="">
                      <a href="single-cases.html" className="cases__card-title">
                        Providing health food for the children
                      </a>
                    </div>
                    <div className="cases__card-range">
                      <p className="global__desc m-0">Founded: 40.50%</p>
                      <div className="progress cases__card-progress">
                        <div
                          className="progress-bar cases__card-progress--bar"
                          role="progressbar"
                          style={{ width: "40%" }}
                          aria-valuenow={25}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        ></div>
                      </div>
                      <div className="cases__card-range--bottom">
                        <div className="d-flex align-items-center cases__card-range--bottom---m gap-2">
                          <img
                            className="cases__card-range--dollar"
                            src="/public/assets/img/box.svg"
                            alt="icon"
                          />
                          <span className="cases__card-range--price">
                            Rasied: $34,000
                          </span>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <img
                            className="cases__card-range--dollar"
                            src="/public/assets/img/dollar-s.svg"
                            alt="icon"
                          />
                          <span className="cases__card-range--price">
                            goal: $40,500
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper> */}
        </div>
      </div>
    </div>
  );
}

export default Nonprofitscription;
