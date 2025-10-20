function ContactForm() {
  return (
    <>
      <div className="social global__py pt-5">
        <div className="container p-sm-0">
          <div className="row justify-content-center gap-5 gap-lg-0">
            <div className="col-12 col-sm-10 col-lg-4">
              <div className="social__body">
                <div className="">
                  <div className="social__body--loc" />
                  <div className="social__i">
                    <img
                      className=""
                      src="assets/img/location-i.svg"
                      alt="image"
                    />
                  </div>
                  <div className="">
                    <h4 className="social__text">Our Location</h4>
                    <p className="social__number">
                      1865 E. 71st Street, Chicago, Illinois, 60649
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-sm-10 col-lg-4">
              <div className="social__body">
                <div className="">
                  <div className="social__body--con" />
                  <div className="social__i">
                    <img
                      className=""
                      src="assets/img/phone-icon.svg"
                      alt="image"
                    />
                  </div>
                  <div className="">
                    <h4 className="social__text">Our Contact</h4>
                    <p className="social__number">312-863-9309</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-sm-10 col-lg-4">
              <div className="social__body">
                <div className="">
                  <div className="social__body--mail" />
                  <div className="social__i">
                    <img
                      className=""
                      src="assets/img/mail-icon.svg"
                      alt="image"
                    />
                  </div>
                  <div className="">
                    <h4 className="social__text">Send Mail</h4>
                    <p className="social__number">amapnetwork@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="contact global__py pt-0">
        <div className="container p-sm-0">
          <div className="row">
            <form action="#" method="POST" className="contact__form">
              <div
                className="col-12 col-md-9 col-lg-6 text-center m-auto"
                // data-aos="fade-down"
                // data-aos-duration={1000}
              >
                <h3 className="global__text">contact us</h3>
                <h2 className="global__heading">Get in Touch With Us</h2>
              </div>
              <div className="contact__form-body">
                <div className="">
                  <input
                    id="nameInp"
                    className="contact__form-inp form-control"
                    type="text"
                    placeholder="Enter Your Name"
                  />
                  <div className="">
                    <span className="sign__text sign__text-name text-danger d-none">
                      Use a valid name
                    </span>
                    <span className="sign__text sign__text-name--required text-danger d-none">
                      Name is required
                    </span>
                  </div>
                </div>
                <div className="">
                  <input
                    id="emailInp"
                    className="contact__form-inp form-control"
                    type="email"
                    placeholder="Enter Your Email"
                  />
                  <div className="">
                    <span className="sign__text sign__text-email text-danger d-none">
                      Email must be valid
                    </span>
                    <span className="sign__text sign__text-email--required text-danger d-none">
                      Email is required
                    </span>
                  </div>
                </div>
                <div className="">
                  <input
                    id="phnInp"
                    className="contact__form-inp form-control"
                    type="tel"
                    placeholder="Enter Phone Number"
                  />
                  <div className="">
                    <span className="sign__text sign__text-phn--required text-danger d-none">
                      Phone number is required
                    </span>
                    <span className="sign__text sign__text-phn text-danger d-none">
                      Number must be valid
                    </span>
                  </div>
                </div>
                <div className="">
                  <select className="contact__form-inp form-select">
                    <option value={1}>Choose Subject</option>
                    <option value={2}>Choose two</option>
                    <option value={3}>Choose three</option>
                    <option value={4}>Choose four</option>
                  </select>
                </div>
                <div className="contact__form-body--comnt">
                  <textarea
                    className="contact__form-inp form-control"
                    id="comment"
                    cols={30}
                    rows={5}
                    placeholder="Write Your Message"
                    defaultValue={""}
                  />
                  <span className="sign__text sign__text-msg--required text-danger d-none">
                    Message is required
                  </span>
                </div>
                <div className="">
                  <input
                    className="donation__btn global__btn mt-0"
                    type="submit"
                    defaultValue="send message"
                  />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContactForm;
