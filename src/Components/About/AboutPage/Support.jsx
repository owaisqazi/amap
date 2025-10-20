/* eslint-disable react/prop-types */

import Card from "../../Card/Card";

export default function Support({data}) {
  // const data = [
  //   {
  //     title: " Civic Engagement",
  //     description:
  //       "Build strong communities through active civic engagement and participation.",
  //   },
  //   {
  //     title: "Economic Empowerment",
  //     description:
  //       "Foster economic empowerment and entrepreneurship within the Moorish-American community.",
  //   },
  //   {
  //     title: "Social Justice and Collaboration",
  //     description:
  //     "Promote knowledge, understanding, social justice, and inclusive collaboration to create positive change.",
  //   },
  //   {
  //     title: "Humanitarian Efforts",
  //     description:
  //       "Help to uplift fallen humanity and enhance the quality of all life.",
  //   },
  //   {
  //     title: "Educational Empowerment",
  //     description:
  //       "Provide comprehensive educational resources and research opportunities to uplift Moorish-Americans.",
  //   },
  //   {
  //     title: "Advocacy",
  //     description:
  //       "Advocate for the rights, heritage, self-determination, and cultural contributions of Moorish-Americans and the Moorish Science Temple of America.",
  //   },
  //   {
  //     title: "Holistic Health and Sustainable Practices",
  //     description:
  //       "Promote holistic health and sustainable agricultural practices.",
  //   },
  // ];
  return (
    <div className="support">
      <div className="container p-sm-0">
     <div className='row'>
     {data
    ?.filter(e => e?.section === 'about us')?.map(e => (
      <Card key={e.title} title={e.title} description={e.description}/>
    ))}
     </div>
        
      </div>
    </div>
  );
}
