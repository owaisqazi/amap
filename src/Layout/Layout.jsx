/* eslint-disable react/prop-types */

import Footer from "../Components/Footer";
import Header from "../Components/Header";


// import Banner from "../Ads/BannerHome";

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <Header />
      {children}
      {/* <Banner /> */}
      <Footer />
    </div>
  );
};

export default Layout;
