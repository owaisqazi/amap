import Layout from "../../../Layout/Layout";
import Banner from "../../Banner/Banner";
import Join from "../../Join/Join";
import { useAllBoxs } from "../../../Services/Box";
// import Blog from "../../Blog/Blog";
// import Team from "../../Team/Team";
// import Testimoniol from "../../Testemoniol/Testimoniol";
import Donation from "./Donation";
import Support from "./Support";
import { useAllDynamicSectionPage } from "../../../Services/dynamicSectionPage";

export default function Index() {
  const {data} =useAllBoxs()
  const {data:sectionData} = useAllDynamicSectionPage()
  
  return (
    <>
      <Layout>
        <Banner name='About Us'/>
        <Support data={data?.aboutUs}/>
        <Donation sectionData={sectionData?.homeDynamic?.find((e) => e?.section === "about us") || {}}/>
        {/* <Team /> */}
        {/* <Testimoniol />
        <Blog /> */}
         <Join/>
      </Layout>
    </>
  );
}
