
import { useEffect } from "react";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";
import GoalsObjectivesSupport from "../../Components/GoalsObjectives/GoalsObjectivesSupport";
import Join from "../../Components/Join/Join";
import GoalsObjectivesDetail from "../../Components/GoalsObjectives/GoalsObjectivesDetail";
import { useAllBoxs } from "../../Services/Box";

function GoalsObjectives() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const {data} =useAllBoxs()

  return (
    <Layout>
      <Banner name='Goals & Objectives'/>
      <GoalsObjectivesDetail/>
      <GoalsObjectivesSupport data={data?.aboutUs}/>
      <Join/>
    </Layout>
  );
}

export default GoalsObjectives;
