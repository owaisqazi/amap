import { useAllDynamicSectionPage } from "../../Services/dynamicSectionPage";

export default function Detail() {
  const {data:sectionData} = useAllDynamicSectionPage()

  const pressDetail =sectionData?.homeDynamic?.find((e) => e?.section.toLowerCase() === "press") || {};
    return (
      <div className="donation global__py">
        <div className="container p-sm-0">
          <div className="row align-items-center justify-content-between">
            <div
              className="col-12 col-md-9 col-lg-5"
              // data-aos="fade-right"
              // data-aos-duration={1000}
            >
                <div dangerouslySetInnerHTML={{ __html: pressDetail?.title || "" }} />
              {/* <h3 className="global__text">Press</h3> */}
              {/* <h2 className="donation__heading global__heading">
              Moorish-American Awareness Month
              </h2> */}
              <p className="donation__desc global__desc m-0">{pressDetail?.description||''}</p>
              <div className="donation__mt">
                <div className="">
                  <a href="#" className="donation__btn global__btn m-0">
                  Learn More
                  </a>
                </div>
              
              </div>
            </div>
            <div
              className="col-6 d-none d-lg-block position-relative"
              // data-aos="fade-left"
              // data-aos-duration={1000}
            >
               <div className="donation__img d-flex justify-content-center">
              <img className="img-fluid" src={pressDetail?.image_url || ''} alt="image" />
            </div>
            
            </div>
          </div>
        </div>
      </div>
    );
  }
  