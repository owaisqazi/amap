/* eslint-disable react/no-unescaped-entities */
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { useRef } from "react";

function Testimoniol() {
  const swiperRef = useRef(null);
  return (
    <div className="testimonial">
      <div className="container p-sm-0">
        <div className="row">
          <div
            className="col-12 col-md-9 col-lg-6 text-center m-auto"
            // data-aos="fade-down"
            // data-aos-duration={1000}
          >
            <h3 className="global__text">Testimonials</h3>
            <h2 className="global__heading">What people say's about us</h2>
          </div>
        </div>
        <div className="testimonial__body">
          <div className="testimonial__body-slider">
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
            //   pagination={{
            //     clickable: true,
            //   }}
            //   //   navigation={true}
              modules={[Autoplay, Pagination, Navigation]}
              className="mySwiper"
            >
              <SwiperSlide style={{display:"flex",justifyContent:"space-between"}}>
                <div className="">
                  <div className="testimonial__card">
                    <div className="">
                      <ul className="testimonial__card-ul">
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                      </ul>
                    </div>
                    <div className="" style={{marginLeft:"10px"}}>
                      <p className="global__desc testimonial__card-desc">
                        Campoal is great for people to bring changes to what
                        they believe in, it’s nice to see some good morals and
                        common sense being acknowledge where modern governments
                        etc fail.
                      </p>
                      <div className="d-flex align-items-center">
                        <img
                          className="img-fluid"
                          src="/public/assets/img/client-1.png"
                          alt="user"
                        />
                        <div className="ps-3">
                          <h4 className="testimonial__card-name">
                            Priscilla Lucas
                          </h4>
                          <span className="testimonial__card-type">
                            Founder
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div className="">
                  <div className="testimonial__card">
                    <div className="">
                      <ul className="testimonial__card-ul">
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                      </ul>
                    </div>
                    <div className="">
                      <p className="testimonial__card-desc global__desc">
                        Campoal is great for people to bring changes to what
                        they believe in, it’s nice to see some good morals and
                        common sense being acknowledge where modern governments
                        etc fail.
                      </p>
                      <div className="d-flex align-items-center">
                        <img
                          className="img-fluid"
                          src="/public/assets/img/client-2.png"
                          alt="user"
                        />
                        <div className="ps-3">
                          <h4 className="testimonial__card-name">
                            Dianne Russell
                          </h4>
                          <span className="testimonial__card-type">
                            Founder
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide style={{display:"flex",justifyContent:"space-between"}}>
                <div className="">
                  <div className="testimonial__card">
                    <div className="">
                      <ul className="testimonial__card-ul">
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                      </ul>
                    </div>
                    <div className="">
                      <p className="global__desc testimonial__card-desc">
                        Campoal is great for people to bring changes to what
                        they believe in, it’s nice to see some good morals and
                        common sense being acknowledge where modern governments
                        etc fail.
                      </p>
                      <div className="d-flex align-items-center">
                        <img
                          className="img-fluid"
                          src="/public/assets/img/client-1.png"
                          alt="user"
                        />
                        <div className="ps-3">
                          <h4 className="testimonial__card-name">
                            Priscilla Lucas
                          </h4>
                          <span className="testimonial__card-type">
                            Founder
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div className="">
                  <div className="testimonial__card">
                    <div className="">
                      <ul className="testimonial__card-ul">
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                        <li>
                          <i className="fa-solid fa-star" />
                        </li>
                      </ul>
                    </div>
                    <div className="">
                      <p className="testimonial__card-desc global__desc">
                        Campoal is great for people to bring changes to what
                        they believe in, it’s nice to see some good morals and
                        common sense being acknowledge where modern governments
                        etc fail.
                      </p>
                      <div className="d-flex align-items-center">
                        <img
                          className="img-fluid"
                          src="/public/assets/img/client-2.png"
                          alt="user"
                        />
                        <div className="ps-3">
                          <h4 className="testimonial__card-name">
                            Dianne Russell
                          </h4>
                          <span className="testimonial__card-type">
                            Founder
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>

            {/* <div className="">
              <div className="testimonial__card">
                <div className="">
                  <ul className="testimonial__card-ul">
                    <li>
                      <i className="fa-solid fa-star" />
                    </li>
                    <li>
                      <i className="fa-solid fa-star" />
                    </li>
                    <li>
                      <i className="fa-solid fa-star" />
                    </li>
                    <li>
                      <i className="fa-solid fa-star" />
                    </li>
                    <li>
                      <i className="fa-solid fa-star" />
                    </li>
                  </ul>
                </div>
                <div className="">
                  <p className="testimonial__card-desc global__desc">
                    Campoal is great for people to bring changes to what they
                    believe in, it’s nice to see some good morals and common
                    sense being acknowledge where modern governments etc fail.
                  </p>
                  <div className="d-flex align-items-center">
                    <img
                      className="img-fluid"
                      src="/public/assets/img/client-2.png"
                      alt="user"
                    />
                    <div className="ps-3">
                      <h4 className="testimonial__card-name">Dianne Russell</h4>
                      <span className="testimonial__card-type">Founder</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="">
              <div className="testimonial__card">
                <div className="">
                  <ul className="testimonial__card-ul">
                    <li>
                      <i className="fa-solid fa-star" />
                    </li>
                    <li>
                      <i className="fa-solid fa-star" />
                    </li>
                    <li>
                      <i className="fa-solid fa-star" />
                    </li>
                    <li>
                      <i className="fa-solid fa-star" />
                    </li>
                    <li>
                      <i className="fa-solid fa-star" />
                    </li>
                  </ul>
                </div>
                <div className="">
                  <p className="global__desc testimonial__card-desc">
                    Campoal is great for people to bring changes to what they
                    believe in, it’s nice to see some good morals and common
                    sense being acknowledge where modern governments etc fail.
                  </p>
                  <div className="d-flex align-items-center">
                    <img
                      className="img-fluid"
                      src="/public/assets/img/client-1.png"
                      alt="user"
                    />
                    <div className="ps-3">
                      <h4 className="testimonial__card-name">
                        Priscilla Lucas
                      </h4>
                      <span className="testimonial__card-type">Founder</span>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimoniol;
