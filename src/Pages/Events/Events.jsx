
import { useEffect } from "react";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";
import Join from "../../Components/Join/Join";
import EventsSupport from "../../Components/Events/EventsSupport";
import { useAllEvents, useUpcomingvents } from "../../Services/Event";
import MyCalendar from "../../Components/Events/MyCalendar";

function Events() {
  const {data} = useAllEvents()
  const Upcomingdata = useUpcomingvents()
  const accesstoken = localStorage.getItem("accesstoken")
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <Layout>
      <Banner name='Events'/>
      {accesstoken&&(
      <MyCalendar Upcomingdata={Upcomingdata?.data}/>
      )}
      <EventsSupport data={data}/>
      <Join/>
    </Layout>
  );
}

export default Events;
