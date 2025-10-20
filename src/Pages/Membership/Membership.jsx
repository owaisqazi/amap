
// import { useEffect, useState } from "react";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";
import Detail from "../../Components/Membership/Detail";
import Detail1 from "../../Components/Membership/Detail1";
import Subscription from "../../Components/Subscription/Subscription";
import Nonprofitscription from "../../Components/Subscription/Nonprofitscription";
// import axios from "axios";
import { useAllDynamicSection } from "../../Services/dynamicSection";
import { useAllPlans } from "../../Services/Plan";
import OtherSubscription from "../../Components/Subscription/OtherSubscription";
// import Support from "../../Components/Press/Support";

function Membership() {
  // const [data, setData] = useState([]);

  // const subscriptionApi = () => {
  //   axios
  //     .get("https://amap.dev-hi.xyz/api/dynamic-section")
  //     .then(function (response) {
  //       console.log(response?.data?.dynamicSections,'dynamic--->');
  //       setData(response?.data?.dynamicSections);
  //     })
  //     .catch(function (error) {
  //       console.log(error);
  //     });
  // };
  const { data } = useAllDynamicSection()
  const { data: plan } = useAllPlans()
  console.log(plan, 'plan==>')
  return (
    <Layout>
      <Banner name='Membership' />
      <Detail Title={"Membership"} data={data?.dynamicSections} />
      <Subscription data={plan} />
      <Nonprofitscription />
      <OtherSubscription data={plan} />
      <Detail1 data={data?.dynamicSections} />
    </Layout>
  );
}

export default Membership;
