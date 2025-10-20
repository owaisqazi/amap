import { useAllPageDescription } from "../../Services/PageDescription";

export default function MissionStatementDetail() {
  const {data} =useAllPageDescription()
  const missionStatement = data?.pages?.find((e) => e?.page === "mission & vision statement")||{}
  return (
    <div className="donation global__py">
      <div className="container p-sm-0">
        <div className="row align-items-center justify-content-between">
          <div
            className="col-12 col-md-12 col-lg-12"
            // data-aos="fade-right"
            // data-aos-duration={1000}
          >
             
              <div
            
                dangerouslySetInnerHTML={{ __html: missionStatement.description || "" }}
              />
      
          
          </div>
        </div>
      </div>
    </div>
  );
}
