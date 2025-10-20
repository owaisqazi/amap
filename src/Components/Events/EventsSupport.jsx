/* eslint-disable react/prop-types */
/* eslint-disable react/jsx-key */
import EventsCard from "./EventsCard";

export default function EventsSupport({data}) {
  return (
    <div className="support bg-white">
      <div className="container p-sm-0">
      <h3 className="text-center fs-1">All Events</h3>
        <div className="row ">{data?.map(e=><EventsCard title={e?.title} date={e?.event_date} start_time={e?.start_time} end_time={e?.end_time} Location={e?.location}/>)}</div>
      </div>
    </div>
  );
}
