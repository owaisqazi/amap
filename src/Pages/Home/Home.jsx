import { useEffect } from "react";
// import About from "../Components/About/About";
// import Blog from "../Components/Blog/Blog";
// import Cases from "../Components/Cases/Cases";
import Hero from "../../Components/HeroSection/Hero";
import Join from "../../Components/Join/Join";
// import Number from "../Components/Number/Number";
import Org from "../../Components/Org/Org";
// import Service from "../Components/Service/Service";
// import Team from "../Components/Team/Team";
// import Testimoniol from "../Components/Testemoniol/Testimoniol";
import Layout from "../../Layout/Layout";
import Support from "../../Components/About/AboutPage/Support";
import { useAllDynamicSectionPage } from "../../Services/dynamicSectionPage";
import Donation from "../../Components/About/AboutPage/Donation";
import { useAllBoxs } from "../../Services/Box";
import { useAllMissons } from "../../Services/Mission";
import DynamicSection from "../../Components/DynamicSection/DynamicSection";

function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const { data: sectionData } = useAllDynamicSectionPage();
  const { data } = useAllBoxs();
  const { data:mission ,isloading} = useAllMissons();

  return (
    <Layout>
      <Hero sectionData={sectionData?.homeDynamic?.find((e) => (e?.section === "home" && e?.priority === '1st')) || {}} />
      {/* <Cases /> */}
      {/* <About /> */}
      <Donation sectionData={sectionData?.homeDynamic?.find((e) => e?.section === "about us") || {}}/>
      <Support data={data?.aboutUs} />
      {/* <Service /> */}
      {!isloading && <Org mission={mission}/>}
      {sectionData?.homeDynamic?.filter((e) => e?.section === "home" && e?.priority !== '1st').map((e,i)=><DynamicSection sectionData={e} key={i}/>)}
      
      
      {/* <Number /> */}
      {/* <Testimoniol /> */}
      {/* <Team /> */}
      {/* <Blog/> */}
      <Join />
    </Layout>
  );
}

export default Home;
