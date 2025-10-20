/* eslint-disable react/prop-types */
/* eslint-disable react/jsx-key */
import Card from "../Card/Card";

export default function Support({data}) {
  // const data = [
  //   {
  //     title: " Events",
  //     image: "assets/img/events.jpg",
  //     description:
  //       "We have planned amazing event that will shed insight on the beauty of our culture.",
  //   },
  //   {
  //     title: "Culture",
  //     image: "assets/img/culture.png",
  //     description:
  //       " Experience the significance of Moorish American Culture and contributions.",
  //   },
  //   {
  //     title: " Educational",
  //     image: "assets/img/black-cap.svg",
  //     description:
  //       "Growing and learning is part of who we are but sharing knowledge is key to building communities.",
  //   },
  //   {
  //     title: " Helping Hands",
  //     image: "assets/img/Helping.png",
  //     description:
  //       "We aim to have an informative, engaging, and effective website that aligns with our mission and goals, fostering community involvement and support for our initiatives.",
  //   },
  // ];
  return (
    <div className="support">
      <div className="container p-sm-0">
      <div className="row ">
  {data
    ?.filter(e => e?.section.toLowerCase() === 'press')?.map(e => (
      <Card key={e.title} title={e.title} description={e.description}/>
    ))}
</div>
      </div>
    </div>
  );
}
