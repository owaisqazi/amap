
import { useEffect } from "react";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";

function Educational() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
 
  return (
    <Layout>
      <Banner name='Educational'/>
    </Layout>
  );
}

export default Educational;
