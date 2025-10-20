
import { useEffect } from "react";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";
import Join from "../../Components/Join/Join";
import GeneralOverviewDetail from "../../Components/GeneralOverview/GeneralOverviewDetail";
import { useAllPageDescription } from "../../Services/PageDescription";

function GeneralOverview() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const {data} =useAllPageDescription()

  return (
    <Layout>
      <Banner name='General Overview'/>
      <GeneralOverviewDetail data={data?.pages}/>
      <Join/>
    </Layout>
  );
}

export default GeneralOverview;
