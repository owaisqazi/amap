
import { useEffect } from "react";
import Faqs from "../../Components/Faqs/Faqs";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";
import Join from "../../Components/Join/Join";
import { useAllFaqs } from "../../Services/Faq";

function Faq() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const {data} = useAllFaqs()

  return (
    <Layout>
      <Banner name='FAQS'/>
      <Faqs data={data} />
      <Join/>
    </Layout>
  );
}

export default Faq;
