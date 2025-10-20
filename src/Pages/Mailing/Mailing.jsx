import { useEffect } from "react";
import MailingForm from "../../Components/MailingForm/MailingForm";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";

function Mailing() {
    useEffect(() => {
        window.scrollTo(0, 0);
      }, []);
  return (
    <Layout>
<Banner name='Join our Email List!!🇺🇸🇲🇦'/>     
 <MailingForm />
    </Layout>
  );
}

export default Mailing;
