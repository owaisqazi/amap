
import { useEffect } from "react";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";

function Culture() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
 
  return (
    <Layout>
      <Banner name='Culture'/>
    </Layout>
  );
}

export default Culture;
