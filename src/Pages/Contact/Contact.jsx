import { useEffect } from "react";
import ContactForm from "../../Components/Contact/ContactForm";
import ContactMap from "../../Components/Contact/ContactMap";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";
import Join from "../../Components/Join/Join";

export default function Contact() {
    useEffect(() => {
        window.scrollTo(0, 0);
      }, []);
  return (
    <>
      <Layout>
      <Banner name='Contact Us'/>
        <ContactForm />
        <ContactMap />
        <Join/>
      </Layout>
    </>
  );
}
