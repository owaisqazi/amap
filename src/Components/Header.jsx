import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import { Link, useNavigate } from "react-router-dom";
import { useAllNavbars } from "../Services/Navbar";
import toast from "react-hot-toast";
// import { useAllProfiles } from "../Services/Profile";
import { useAllResourcesPublic } from "../Services/Resourcepublic";
import { FaBars, FaChevronDown } from "react-icons/fa";
import { useState } from "react";

function Header() {
  const navigate = useNavigate();
  // const { data: profileData } = useAllProfiles()
  const { data } = useAllNavbars();
  const { data: DataResourcesPublic } = useAllResourcesPublic();
  const currentuser = JSON.parse(localStorage.getItem("user"));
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

  // const accesstoken = localStorage.getItem("accesstoken");
  const capitalizeFirstLetter = (str) =>
    str?.charAt(0).toUpperCase() + str?.slice(1);

  const Logout = () => {
    localStorage.clear();
    toast.success("user Logout");
    navigate("/");
    window.location.reload();
  };
  // const pages = data?.page?.flat() || [];
  // const groupedPages = pages.reduce((acc, page) => {
  //   const section = page.section?.trim() || "Others";
  //   if (!acc[section]) acc[section] = [];
  //   if (!acc[section].some(p => p.name === page.name)) {
  //     acc[section].push(page);
  //   }
  //   return acc;
  // }, {});

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white menu menu__scroll">
      <div className="container p-sm-0">
        <Link className="navbar-brand menu__logo p-0 m-0" to={"/"}>
          <img
            className="menu__logo-img"
            width="50"
            height="50"
            src="/assets/img/AMAP-01.png"
            alt="logo"
          />
        </Link>
        <button
          className="navbar-toggler menu__toggle"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <FaBars />
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav m-auto menu__list my-3 my-lg-0">
            {/* <li className="nav-item dropdown"> */}
            <li className="nav-item">
              <Link className="nav-link menu__list-link"
                style={{ paddingTop: 3 }} to={"/"}>
                Home
              </Link>
              {/* </li> */}
            </li>

            <DropdownButton
              id="dropdown-button-dark-example22"
              variant="transparant"
              onMouseEnter={() => handleHover("about", true)}
              onMouseLeave={() => handleHover("about", false)}
              show={hover.about}
              title={
                <div className="flex items-center justify-between" id="textIcon1">
                  About Us <FaChevronDown size={12} className="ms-2" />
                </div>
              }
              className="nav-link menu__list-link"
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
            <DropdownButton
              id="dropdown-button-dark-example22"
              variant="transparant"
              onMouseEnter={() => handleHover("programs", true)}
              onMouseLeave={() => handleHover("programs", false)}
              show={hover.programs}
              title={
                <div className="flex items-center justify-between" id="textIcon1">
                  Programs Networks <FaChevronDown size={12} className="ms-2" />
                </div>
              }
              className="nav-link menu__list-link"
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
            <DropdownButton
              id="dropdown-button-dark-example22"
              variant="transparant"
              onMouseEnter={() => handleHover("membership", true)}
              onMouseLeave={() => handleHover("membership", false)}
              show={hover.membership}
              title={
                <div className="flex items-center justify-between" id="textIcon1">
                  Membership <FaChevronDown size={12} className="ms-2" />
                </div>
              }
              className="nav-link menu__list-link"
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
            <DropdownButton
              id="dropdown-button-dark-example22"
              variant="transparant"
              onMouseEnter={() => handleHover("events", true)}
              onMouseLeave={() => handleHover("events", false)}
              show={hover.events}
              title={
                <div className="flex items-center justify-between" id="textIcon1">
                  Events <FaChevronDown size={12} className="ms-2" />
                </div>
              }
              className="nav-link menu__list-link"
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

            <DropdownButton
              id="dropdown-button-dark-example22"
              variant="transparant"
              onMouseEnter={() => handleHover("press", true)}
              onMouseLeave={() => handleHover("press", false)}
              show={hover.press}
              title={
                <div className="flex items-center justify-between" id="textIcon1">
                  Press <FaChevronDown size={12} className="ms-2" />
                </div>
              }
              className="nav-link menu__list-link"
              style={{ paddingTop: 3 }}
              data-bs-theme="transparant"
            >
              {/* <Dropdown.Item as={Link} to={"/press"}>
                Press
              </Dropdown.Item> */}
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
            <DropdownButton
              id="dropdown-button-dark-example22"
              variant="transparant"
              onMouseEnter={() => handleHover("resources", true)}
              onMouseLeave={() => handleHover("resources", false)}
              show={hover.resources}
              title={
                <div className="flex items-center justify-between" id="textIcon1">
                  Resources <FaChevronDown size={12} className="ms-2" />
                </div>
              }
              className="nav-link menu__list-link"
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

            {/* <li className="nav-item">
              <Link className="nav-link menu__list-link"
                style={{ paddingTop: 3 }} to={"/contact"}>
                contact
              </Link>
            </li> */}
            <DropdownButton
              id="dropdown-button-dark-example22"
              variant="transparant"
              onMouseEnter={() => handleHover("contact", true)}
              onMouseLeave={() => handleHover("contact", false)}
              show={hover.contact}
              title={
                <div className="flex items-center justify-between" id="textIcon1">
                  Contact <FaChevronDown size={12} className="ms-2" />
                </div>
              }
              className="nav-link menu__list-link"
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
            <li className="nav-item">
              <Link className="nav-link menu__list-link"
                style={{ paddingTop: 3 }} to={"/faq"}>
                FAQ
              </Link>
            </li>
            {/* <DropdownButton
              id="dropdown-button-dark-example22"
              variant="transparant"
              onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      show={show}
              title="Resources"
              className="nav-link menu__list-link" 
              style={{paddingTop:3}}
              data-bs-theme="transparant"
              // onClick={handleDropdownClick}
            >
              {(accesstoken ? DataResources?.page : DataResourcesPublic?.page)
                ?.filter((e) => e?.section === "resource")
                ?.map((a, i) => (
                  <Dropdown.Item
                    key={i}
                    as={Link}
                    to={`/${a.slug}?section=${a.section}`}
                    className=""
                  >
                    {a?.name}
                  </Dropdown.Item>
                ))}
            </DropdownButton> */}

          </ul>
          <div className="d-sm-flex d-lg-block gap-4 mt-3 mt-lg-0">
            {currentuser ? (
              <div className="d-flex align-items-center">
                <DropdownButton
                  id="dropdown-profile2"
                  variant="light"
                  onMouseEnter={() => handleHover("profile", true)}
                  onMouseLeave={() => handleHover("profile", false)}
                  show={hover.profile}
                  title={
                    <div className="flex items-center justify-between" id="textIcon1">
                      {currentuser?.name || "Profile"} <FaChevronDown size={12} className="ms-2" />
                    </div>
                  }
                  style={{ padding: "5px" }}
                  className="menu__btn menu__btn-in m-0 mb-lg-0"
                >

                  <Dropdown.Divider />
                  <Dropdown.Item as={Link} to={"/profile"}>
                    Profile
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => Logout()}>Logout</Dropdown.Item>
                </DropdownButton>
                {/* <div onClick={() => Logout()}>
                  <Link
                    to=""
                    className="btn menu__btn menu__btn-in mb-3 mb-lg-0"
                  >
                    log out
                  </Link>
                </div> */}
              </div>
            ) : (
              <Link
                to="/signin"
                className="btn menu__btn menu__btn-up mb-3 mb-lg-0"
              >
                sign in
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Header;
