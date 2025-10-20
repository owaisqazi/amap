import { useEffect } from "react";
import MembershipForm from "../../Components/MembershipForm/MembershipForm";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";

function Form() {
    useEffect(() => {
        window.scrollTo(0, 0);
      }, []);
  return (
    <Layout>
<Banner name='The Alliance for Moorish-American Progress-Allied Membership Application Form'/>     
 <MembershipForm />
    </Layout>
  );
}

export default Form;
