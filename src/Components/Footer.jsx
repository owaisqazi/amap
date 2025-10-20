import { Link } from "react-router-dom";
import { FaChevronDown, FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { useState } from "react";
import { useAllResourcesPublic } from "../Services/Resourcepublic";
import { useAllNavbars } from "../Services/Navbar";
import { Dropdown, DropdownButton } from "react-bootstrap";
function Footer() {
  const { data } = useAllNavbars();
  const { data: DataResourcesPublic } = useAllResourcesPublic();
  const [hover, setHover] = useState({
    about: false,
    programs: false,
    programsInner: false,
    committees: false,
    thinktanks: false,
    action: false,
    membership: false,
    events: false,
    press: false,
    resources: false,
    publicRes: false,
    memberRes: false,
    profile: false,
    contact: false,
  });
  const handleHover = (key, state) => {
    setHover((prev) => ({ ...prev, [key]: state }));
  };
  const capitalizeFirstLetter = (str) =>
    str?.charAt(0).toUpperCase() + str?.slice(1);
  return (
    <>
      <div className="footer">
        <div className="container p-sm-0">
          <div className="row justify-content-between">
            <div className="col-12 col-md-6 col-lg-3 col-xl-3">
              <Link to="/">
                <img
                  className="img-fluid"
                  src="/assets/img/AMAP-01.png"
                  alt="logo"
                  width='100'
                  height='200'
                />
              </Link>
              <p className="global__desc footer__desc">
                The Alliance for Moorish-American Progress
              </p>
              <div className="footer__social">
                <ul className="footer__social-ul">
                  <li>
                    <Link
                      className="footer__social-link"
                    // href="https://www.facebook.com/"
                    >
                      {/* <i className="fas-brands fas-facebook" /> */}
                      <FaFacebookF color='white' />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="footer__social-link"
                    // href="https://linkedin.com/"
                    >
                      {/* <i className="fas-brands fas-linkedin-in" /> */}
                      <FaLinkedinIn color='white' />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="footer__social-link"
                    // href="https://www.instagram.com/"
                    >
                      {/* <i className="fas-brands fas-instagram" /> */}
                      <FaInstagram color='white' />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="footer__social-link"
                    // href="https://twitter.com/"
                    >
                      {/* <i className="fas-brands fas-twitter" /> */}
                      <FaTwitter color='white' />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-2 col-xl-2 d-md-flex justify-content-center my-5 my-md-0">
              <div className="">
                <h4 className="footer__sub">explore</h4>
                <ul className="footer__list">
                  <li>
                    <DropdownButton
                      id="dropdown-button-dark-example22"
                      variant="transparant"
                      onMouseEnter={() => handleHover("about", true)}
                      onMouseLeave={() => handleHover("about", false)}
                      show={hover.about}
                      title={
                        <div className="flex text-white items-center justify-between" id="textIcon1">
                          About Us <FaChevronDown size={12} className="ms-2" />
                        </div>
                      }
                      className="footer__list-item ms-0 ps-0"
                      style={{ paddingTop: 3 }}
                      data-bs-theme="transparant"
                    >
                      <Dropdown.Item as={Link} to="/about">
                        About Us
                      </Dropdown.Item>
                      <Dropdown.Item as={Link} to="/general-overview">
                        General Overview
                      </Dropdown.Item>
                      <Dropdown.Item as={Link} to="/mission-statement">
                        Mission & Vision Statement
                      </Dropdown.Item>
                      <Dropdown.Item as={Link} to="/goals-objectives">
                        Goals Objectives
                      </Dropdown.Item>
                      {/* <Dropdown.Item as={Link} to="/membership">
                                    Membership
                                  </Dropdown.Item> */}
                      {data?.page
                        ?.filter((e) => e?.section === "about us")
                        ?.map((a, i) => (
                          <Dropdown.Item
                            key={i}
                            as={Link}
                            to={`/${a.slug}?section=${a.section}`}
                          >
                            {capitalizeFirstLetter(a?.name)}
                          </Dropdown.Item>
                        ))}
                    </DropdownButton>
                  </li>
                  <li>
                    <DropdownButton
                      id="dropdown-button-dark-example22"
                      variant="transparant"
                      onMouseEnter={() => handleHover("programs", true)}
                      onMouseLeave={() => handleHover("programs", false)}
                      show={hover.programs}
                      title={
                        <div className="flex text-white items-center justify-between" id="textIcon1">
                          Programs Networks <FaChevronDown size={12} className="ms-2" />
                        </div>
                      }
                      className="footer__list-item ms-0 ps-0"
                      style={{ paddingTop: 3 }}
                      data-bs-theme="transparant"
                    >
                      <DropdownButton
                        id="dropdown-button-dark-example22"
                        variant="transparant"
                        onMouseEnter={() => handleHover("programsInner", true)}
                        onMouseLeave={() => handleHover("programsInner", false)}
                        show={hover.programsInner}
                        title={
                          <div className="flex items-center justify-between" id="textIcon1">
                            Programs <FaChevronDown size={12} className="ms-2" />
                          </div>
                        }
                        className="nav-link menu__list-link"
                        style={{ paddingTop: 3 }}
                        data-bs-theme="transparant"
                      >
                        {data?.page
                          ?.filter((e) => e?.section === "programs")
                          ?.map((a, i) => (
                            <Dropdown.Item
                              key={i}
                              as={Link}
                              to={`/${a.slug}?section=${a.section}`}
                            >
                              {capitalizeFirstLetter(a?.name)}
                            </Dropdown.Item>
                          ))}
                      </DropdownButton>
                      <DropdownButton
                        id="dropdown-button-dark-example22"
                        variant="transparant"
                        onMouseEnter={() => handleHover("committees", true)}
                        onMouseLeave={() => handleHover("committees", false)}
                        show={hover.committees}
                        title={
                          <div className="flex items-center justify-between" id="textIcon1">
                            Committees <FaChevronDown size={12} className="ms-2" />
                          </div>
                        }
                        className="nav-link menu__list-link"
                        style={{ paddingTop: 3 }}
                        data-bs-theme="transparant"
                      >
                        {data?.page
                          ?.filter((e) => e?.section === "committees")
                          ?.map((a, i) => (
                            <Dropdown.Item
                              key={i}
                              as={Link}
                              to={`/${a.slug}?section=${a.section}`}
                            >
                              {capitalizeFirstLetter(a?.name)}
                            </Dropdown.Item>
                          ))}
                      </DropdownButton>
                      <DropdownButton
                        id="dropdown-button-dark-example22"
                        variant="transparant"
                        onMouseEnter={() => handleHover("thinktanks", true)}
                        onMouseLeave={() => handleHover("thinktanks", false)}
                        show={hover.thinktanks}
                        title={
                          <div className="flex items-center justify-between" id="textIcon1">
                            Think Tanks <FaChevronDown size={12} className="ms-2" />
                          </div>
                        }
                        className="nav-link menu__list-link"
                        style={{ paddingTop: 3 }}
                        data-bs-theme="transparant"
                      >
                        {data?.page
                          ?.filter((e) => e?.section === "think tanks")
                          ?.map((a, i) => (
                            <Dropdown.Item
                              key={i}
                              as={Link}
                              to={`/${a.slug}?section=${a.section}`}
                            >
                              {capitalizeFirstLetter(a?.name)}
                            </Dropdown.Item>
                          ))}
                      </DropdownButton>
                      <DropdownButton
                        id="dropdown-button-dark-example22"
                        variant="transparant"
                        onMouseEnter={() => handleHover("action", true)}
                        onMouseLeave={() => handleHover("action", false)}
                        show={hover.action}
                        title={
                          <div className="flex items-center justify-between" id="textIcon1">
                            Action Networks <FaChevronDown size={12} className="ms-2" />
                          </div>
                        }
                        className="nav-link menu__list-link"
                        style={{ paddingTop: 3 }}
                        data-bs-theme="transparant"
                      >
                        {data?.page
                          ?.filter((e) => e?.section === "action networks")
                          ?.map((a, i) => (
                            <Dropdown.Item
                              key={i}
                              as={Link}
                              to={`/${a.slug}?section=${a.section}`}
                            >
                              {capitalizeFirstLetter(a?.name)}
                            </Dropdown.Item>
                          ))}
                      </DropdownButton>
                    </DropdownButton>
                  </li>
                  <li>
                    <DropdownButton
                      id="dropdown-button-dark-example22"
                      variant="transparant"
                      onMouseEnter={() => handleHover("membership", true)}
                      onMouseLeave={() => handleHover("membership", false)}
                      show={hover.membership}
                      title={
                        <div className="flex text-white items-center justify-between" id="textIcon1">
                          Membership <FaChevronDown size={12} className="ms-2" />
                        </div>
                      }
                      className="footer__list-item ms-0 ps-0"
                      style={{ paddingTop: 3 }}
                      data-bs-theme="transparant"
                    >
                      {data?.page
                        ?.filter((e) => e?.section === "membership")
                        ?.map((a, i) => (
                          <Dropdown.Item
                            key={i}
                            as={Link}
                            to={`/${a.slug}?section=${a.section}`}
                          >
                            {capitalizeFirstLetter(a?.name)}
                          </Dropdown.Item>
                        ))}
                      <Dropdown.Item as={Link} to={"/membership"}>
                        Join Now
                      </Dropdown.Item>
                    </DropdownButton>
                  </li>
                  <li>
                    <DropdownButton
                      id="dropdown-button-dark-example22"
                      variant="transparant"
                      onMouseEnter={() => handleHover("events", true)}
                      onMouseLeave={() => handleHover("events", false)}
                      show={hover.events}
                      title={
                        <div className="flex text-white items-center justify-between" id="textIcon1">
                          Events <FaChevronDown size={12} className="ms-2" />
                        </div>
                      }
                      className="footer__list-item ms-0 ps-0"
                      style={{ paddingTop: 3 }}
                      data-bs-theme="transparant"
                    >
                      <Dropdown.Item as={Link} to={"/events"}>
                        Events
                      </Dropdown.Item>
                      {/* {sectionData?.homeDynamic?.filter((e) => e?.section === "home" && e?.priority !== '1st').map((e,i)=><DynamicSection sectionData={e} key={i}/>)} */}
                      {data?.page
                        ?.filter((e) => e?.section === "events")
                        ?.map((a, i) => (
                          <Dropdown.Item
                            key={i}
                            as={Link}
                            to={`/${a.slug}?section=${a.section}`}
                            classsName=""
                          >
                            {a?.name}
                          </Dropdown.Item>
                        ))}
                    </DropdownButton>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-3 col-xl-3 d-md-flex justify-content-center my-5 my-md-0">
              <div className="">
                <h4 className="footer__sub">explore</h4>
                <ul className="footer__list">
                  <li>
                    <DropdownButton
                      id="dropdown-button-dark-example22"
                      variant="transparant"
                      onMouseEnter={() => handleHover("press", true)}
                      onMouseLeave={() => handleHover("press", false)}
                      show={hover.press}
                      title={
                        <div className="flex text-white items-center justify-between" id="textIcon1">
                          Press <FaChevronDown size={12} className="ms-2" />
                        </div>
                      }
                      className="footer__list-item ms-0 ps-0"
                      style={{ paddingTop: 3 }}
                      data-bs-theme="transparant"
                    >
                      <Dropdown.Item as={Link} to={"/events"}>
                        Events
                      </Dropdown.Item>
                      {/* {sectionData?.homeDynamic?.filter((e) => e?.section === "home" && e?.priority !== '1st').map((e,i)=><DynamicSection sectionData={e} key={i}/>)} */}
                      {data?.page
                        ?.filter((e) => e?.section === "press")
                        ?.map((a, i) => (
                          <Dropdown.Item
                            key={i}
                            as={Link}
                            to={`/${a.slug}?section=${a.section}`}
                            classsName=""
                          >
                            {a?.name}
                          </Dropdown.Item>
                        ))}
                    </DropdownButton>
                  </li>
                  <li>
                    <DropdownButton
                      id="dropdown-button-dark-example22"
                      variant="transparant"
                      onMouseEnter={() => handleHover("resources", true)}
                      onMouseLeave={() => handleHover("resources", false)}
                      show={hover.resources}
                      title={
                        <div className="flex text-white items-center justify-between" id="textIcon1">
                          Resources <FaChevronDown size={12} className="ms-2" />
                        </div>
                      }
                      className="footer__list-item ms-0 ps-0"
                      style={{ paddingTop: 3 }}
                      data-bs-theme="transparant"
                    >
                      <DropdownButton
                        id="dropdown-button-dark-example22"
                        variant="transparant"
                        onMouseEnter={() => handleHover("publicRes", true)}
                        onMouseLeave={() => handleHover("publicRes", false)}
                        show={hover.publicRes}
                        title={
                          <div className="flex items-center justify-between" id="textIcon1">
                            Public Resources <FaChevronDown size={12} className="ms-2" />
                          </div>
                        }
                        className="nav-link menu__list-link"
                        style={{ paddingTop: 3 }}
                        data-bs-theme="transparant"
                      >
                        {DataResourcesPublic?.publicResources
                          ?.map((a, i) => (
                            <Dropdown.Item
                              key={i}
                              as={Link}
                              to={`/${a.slug}?section=${a.section}`}
                              classsName=""
                            >
                              {a?.name}
                            </Dropdown.Item>
                          ))}
                      </DropdownButton>
                      <DropdownButton
                        id="dropdown-button-dark-example22"
                        variant="transparent"
                        onMouseEnter={() => handleHover("memberRes", true)}
                        onMouseLeave={() => handleHover("memberRes", false)}
                        show={hover.memberRes}
                        title={
                          <div className="flex items-center justify-between" id="textIcon1">
                            Member Resources <FaChevronDown size={12} className="ms-2" />
                          </div>
                        }
                        className="nav-link menu__list-link"
                        style={{ paddingTop: 3 }}
                        data-bs-theme="transparent"
                      >
                        {DataResourcesPublic?.memberResources?.length > 0 ? (
                          DataResourcesPublic?.memberResources?.map((a, i) => (
                            <Dropdown.Item
                              key={i}
                              as={Link}
                              to={`/${a.slug}?section=${a.section}`}
                            >
                              {a?.name}
                            </Dropdown.Item>
                          ))
                        ) : (
                          <Dropdown.Item as={Link} to="/signin">
                            Sign In
                          </Dropdown.Item>
                        )}
                      </DropdownButton>
                    </DropdownButton>
                  </li>
                  <li>
                    {/* <Link className="footer__list-item" to="/general-overview">
                      General Overview
                    </Link> */}
                    <DropdownButton
                      id="dropdown-button-dark-example22"
                      variant="transparant"
                      onMouseEnter={() => handleHover("contact", true)}
                      onMouseLeave={() => handleHover("contact", false)}
                      show={hover.contact}
                      title={
                        <div className="flex text-white items-center justify-between" id="textIcon1">
                          Contact <FaChevronDown size={12} className="ms-2" />
                        </div>
                      }
                      className="footer__list-item ms-0 ps-0"
                      style={{ paddingTop: 3 }}
                      data-bs-theme="transparant"
                    >
                      {data?.page
                        ?.filter((e) => e?.section === "contact")
                        ?.map((a, i) => (
                          <Dropdown.Item
                            key={i}
                            as={Link}
                            to={`/${a.slug}?section=${a.section}`}
                          >
                            {capitalizeFirstLetter(a?.name)}
                          </Dropdown.Item>
                        ))}
                      <Dropdown.Item as={Link} to={"/contact"}>
                        Contact
                      </Dropdown.Item>
                    </DropdownButton>
                  </li>
                  <li>
                    <Link className="footer__list-item" to="/faq">
                      FAQ
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-4 col-xl-4 mt-md-5 mt-xl-0">
              <h4 className="footer__sub">Subscribe Newsletter</h4>
              <p className="global__desc footer__desc">
                Join our newsletter to stay updated about our latest news and
                articles.
              </p>
              <form
                action="#"
                method="POST"
                className="d-flex position-relative"
              >
                <input
                  className="footer__inp form-control"
                  type="text"
                  placeholder="Enter your email"
                />
                <button className="global__btn footer__inp-btn">
                  subscribe
                </button>
              </form>
            </div>
            {/* <div className="col-12 col-md-6 col-lg-4 col-xl-2 mb-5 mb-md-0 mt-md-5 mt-lg-0">
              <div className="">
                <h4 className="footer__sub">Donate</h4>
                <ul className="footer__list">
                  <li>
                    <Link className="footer__list-item" href="donate.html">
                      Give Donation
                    </Link>
                  </li>
                  <li>
                    <Link className="footer__list-item" href="volunteer.html">
                      Become Volunteer
                    </Link>
                  </li>
                  <li>
                    <Link className="footer__list-item" href="#">
                      Child Sponsorship
                    </Link>
                  </li>
                  <li>
                    <Link className="footer__list-item" href="donate.html">
                      Other Ways to Give
                    </Link>
                  </li>
                </ul>
              </div>
            </div> */}
          </div>
          <hr className="footer__border" />
          <div className="row">

            <div className="col-12 text-center">
              <Link className="footer__bottom" to='https://hnhsofttechsolutions.com/'>
                Copyright © 2023 HNH TECH SOFT SOLUTIONS
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
