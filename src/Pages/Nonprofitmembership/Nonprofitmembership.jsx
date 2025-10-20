
import { useEffect } from "react";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";
import Detail from "../../Components/Membership/Detail";
import Detail1 from "../../Components/Membership/Detail1";
import Nonprofitscription from "../../Components/Subscription/Nonprofitscription";
// import Support from "../../Components/Press/Support";

function Nonprofitmembership() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <Layout>
      <Banner name='Non Profit Membership'/>
      <Detail SubTitle={"Non Profit"} Title={"Non Profit"} />
      <Nonprofitscription />
      <Detail1/>
    </Layout>
  );
}

export default Nonprofitmembership;
