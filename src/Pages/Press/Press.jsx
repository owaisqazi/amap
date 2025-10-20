
import { useEffect } from "react";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";
import Support from "../../Components/Press/Support";
import Join from "../../Components/Join/Join";
import { useAllBoxs } from "../../Services/Box";
import { useAllDynamicSectionPage } from "../../Services/dynamicSectionPage";
import Donation from "../../Components/About/AboutPage/Donation";

function Press() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
 const {data} =useAllBoxs()
 const {data:data1} =useAllDynamicSectionPage()
 
  return (
    <Layout>
      <Banner name='Press'/>
      <Support data={data?.aboutUs}/>
      <Donation sectionData={data1?.homeDynamic?.find((e) => e?.section === "press") || {}}/>
      {/* <Detail data={data1}/> */}
      <Join/>
    </Layout>
  );
}

export default Press;
