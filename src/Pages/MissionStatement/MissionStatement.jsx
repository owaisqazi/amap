
import { useEffect } from "react";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";
import Join from "../../Components/Join/Join";
import MissionStatementDetail from "../../Components/MissionStatement/MissionStatementDetail";

function MissionStatement() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <Layout>
      <Banner name='Mission & VISION Statement'/>
      <MissionStatementDetail/>
      <Join/>
    </Layout>
  );
}

export default MissionStatement;
