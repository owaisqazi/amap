
import { useEffect } from "react";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";

function HelpingHands() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
 
  return (
    <Layout>
      <Banner name='Helping Hands'/>
    </Layout>
  );
}

export default HelpingHands;
