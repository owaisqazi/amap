import { useEffect } from "react";
import Index from "../../Components/About/AboutPage/Index"

function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
    <Index/>
    </>
  )
}

export default About