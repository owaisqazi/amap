import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { useRef } from "react";
export default function Blog() {
  const swiperRef = useRef(null);
  return (
    <div className="blog global__py pt-0">
      <div className="container p-sm-0">
        <div className="row">
          <div
            className="col-12 col-md-9 col-lg-6 text-center m-auto"
            // data-aos="fade-down"
            // data-aos-duration={1000}
          >
            <h3 className="global__text">our blog</h3>
            <h2 className="global__heading">Checkout latest news</h2>
          </div>
        </div>
        <div className="row">
          <div className="testimonial__body blog__body">
            <div className="blog__body-slider">
              <Swiper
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
                //   //   navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper"
              >
                <SwiperSlide
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <div className="card blog__card">
                    <a href="blog.html">
                      <img
                        className="img-fluid w-100"
                        src="/public/assets/img/img-4.png"
                        alt="image"
                      />
                    </a>
                    <div className="card-body px-4">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="">
                          <span className="blog__card-span">Donation</span>
                        </div>
                        <hr className="blog__card-line" />
                        <div className="">
                          <span className="blog__card-span">
                            October 25, 2023
                          </span>
                        </div>
                      </div>
                      <div className="">
                        <a href="blog.html" className="blog__title">
                          4 Steps to Take on Your Next Giving Tuesday
                        </a>
                        <p className="global__desc blog__desc">
                          consectetur adipisicing elit, sed do eiusmod tempor
                          incididunt ut labore et dolore magna aliqua. Ut enim
                          ad minim veniam.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="card blog__card">
                    <a href="blog.html">
                      <img
                        className="img-fluid w-100"
                        src="/public/assets/img/img-5.png"
                        alt="image"
                      />
                    </a>
                    <div className="card-body px-4">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="">
                          <span className="blog__card-span">Donation</span>
                        </div>
                        <hr className="blog__card-line" />
                        <div className="">
                          <span className="blog__card-span">
                            October 25, 2023
                          </span>
                        </div>
                      </div>
                      <div className="">
                        <a href="blog.html" className="blog__title">
                          5 Creative Giving Tuesday Nonprofit Storytelling
                        </a>
                        <p className="global__desc blog__desc">
                          consectetur adipisicing elit, sed do eiusmod tempor
                          incididunt ut labore et dolore magna aliqua. Ut enim
                          ad minim veniam.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="card blog__card">
                    <a href="blog.html">
                      <img
                        className="img-fluid w-100"
                        src="/public/assets/img/img-6.png"
                        alt="image"
                      />
                    </a>
                    <div className="card-body px-4">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="">
                          <span className="blog__card-span">Donation</span>
                        </div>
                        <hr className="blog__card-line" />
                        <div className="">
                          <span className="blog__card-span">
                            October 25, 2023
                          </span>
                        </div>
                      </div>
                      <div className="">
                        <a href="blog.html" className="blog__title">
                          Tips for Retaining Donors After Your Giving Campaign
                        </a>
                        <p className="global__desc blog__desc">
                          consectetur adipisicing elit, sed do eiusmod tempor
                          incididunt ut labore et dolore magna aliqua. Ut enim
                          ad minim veniam.
                        </p>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <div className="card blog__card">
                    <a href="blog.html">
                      <img
                        className="img-fluid w-100"
                        src="/public/assets/img/img-4.png"
                        alt="image"
                      />
                    </a>
                    <div className="card-body px-4">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="">
                          <span className="blog__card-span">Donation</span>
                        </div>
                        <hr className="blog__card-line" />
                        <div className="">
                          <span className="blog__card-span">
                            October 25, 2023
                          </span>
                        </div>
                      </div>
                      <div className="">
                        <a href="blog.html" className="blog__title">
                          4 Steps to Take on Your Next Giving Tuesday
                        </a>
                        <p className="global__desc blog__desc">
                          consectetur adipisicing elit, sed do eiusmod tempor
                          incididunt ut labore et dolore magna aliqua. Ut enim
                          ad minim veniam.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="card blog__card">
                    <a href="blog.html">
                      <img
                        className="img-fluid w-100"
                        src="/public/assets/img/img-5.png"
                        alt="image"
                      />
                    </a>
                    <div className="card-body px-4">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="">
                          <span className="blog__card-span">Donation</span>
                        </div>
                        <hr className="blog__card-line" />
                        <div className="">
                          <span className="blog__card-span">
                            October 25, 2023
                          </span>
                        </div>
                      </div>
                      <div className="">
                        <a href="blog.html" className="blog__title">
                          5 Creative Giving Tuesday Nonprofit Storytelling
                        </a>
                        <p className="global__desc blog__desc">
                          consectetur adipisicing elit, sed do eiusmod tempor
                          incididunt ut labore et dolore magna aliqua. Ut enim
                          ad minim veniam.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="card blog__card">
                    <a href="blog.html">
                      <img
                        className="img-fluid w-100"
                        src="/public/assets/img/img-6.png"
                        alt="image"
                      />
                    </a>
                    <div className="card-body px-4">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="">
                          <span className="blog__card-span">Donation</span>
                        </div>
                        <hr className="blog__card-line" />
                        <div className="">
                          <span className="blog__card-span">
                            October 25, 2023
                          </span>
                        </div>
                      </div>
                      <div className="">
                        <a href="blog.html" className="blog__title">
                          Tips for Retaining Donors After Your Giving Campaign
                        </a>
                        <p className="global__desc blog__desc">
                          consectetur adipisicing elit, sed do eiusmod tempor
                          incididunt ut labore et dolore magna aliqua. Ut enim
                          ad minim veniam.
                        </p>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
