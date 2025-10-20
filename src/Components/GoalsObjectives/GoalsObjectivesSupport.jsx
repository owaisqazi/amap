/* eslint-disable react/prop-types */
/* eslint-disable react/jsx-key */
import GoalsObjectivesCard from "./GoalsObjectivesCard";

export default function GoalsObjectivesSupport({data}) {
  // const data = [
  //   {
  //     Title:"ADVOCACY AND CULTURAL PRESERVATION",
  //     description:
  //       "Advocate for the rights, heritage, and cultural contributions of Moorish-Americans.<br />• Create awareness, understanding, and appreciation for the rich history, traditions, and contributions of Moorish-Americans.<br />• Promote social justice, equality, and the preservation of religious liberties within the Moorish-American community.",
  //   },
  //   {
  //     Title:"EDUCATION AND RESEARCH EXCELLENCE",
  //     description:
  //       "• Provide comprehensive educational resources, scholarships, and research opportunities to empower Moorish-Americans to excel academically and contribute to scientific advancements.<br/>• Foster intellectual curiosity, critical thinking, and innovation within the Moorish-American community.<br/>• Promote educational programs and initiatives that preserve Moorish-American cultural heritage and advance knowledge.",
  //   },
  //   {
  //     Title:"CULTIVATING HOLISTIC HEALTH & SUSTAINABLE AGRICULTURAL PRACTICES",
  //     description:
  //       "• Promote holistic health and sustainable farming practices and environmental stewardship within the Moorish-American community.<br/>• Provide education, resources, and support for Moorish-Americans farmers and those involved in healthcare to develop sustainable agricultural initiatives and holistic health practices.<br/>• Foster principles and practices of food security, self-sufficiency, healthy living and economic growth through innovative and environmentally conscious agricultural practices and holistic healthcare practices.",
  //   },
  //   {
  //     Title:"BUILDING STRONG COMMUNITIES THROUGH CIVIC ENGAGEMENT",
  //     description:
  //       "• Encourage active participation in local, regional, and national initiatives that address social issues, promote justice, and enhance the well-being of Moorish-Americans.<br/>• Foster community engagement, collaboration, and grassroots efforts to create positive change.<br/>• Empower Moorish-Americans to be active, informed citizens who contribute to the development and prosperity of their communities.",
  //   },
  //   {
  //     Title:"ECONOMIC EMPOWERMENT AND ENTREPRENEURSHIP",
  //     description:
  //       "• Cultivate economic empowerment within the Moorish-American community through financial literacy, skills development, and mentorship programs.<br/>• Foster entrepreneurship and create opportunities for economic growth, job creation, and sustainable development.<br/>• Promote econo self-sufficiency, wealth creation, and financial stability among Moorish-Americans.",
  //   },
  // ];
  
  return (
    <div className="global__white">
      <div className="container p-sm-0">
        <div className="row ">
        {data?.filter(e => e?.section === 'goal objective')?.map(e => (
      <GoalsObjectivesCard description={e?.description} title={e?.title} />
    ))}
         
        </div>
      </div>
    </div>
  );
}
