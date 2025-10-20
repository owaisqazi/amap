/* eslint-disable react/jsx-key */
/* eslint-disable react/prop-types */
function Org({mission}) {
  console.log(mission,'mission')
  return (
    <div className="org global__py pt-5">
      {mission?.map(e=><div className="container p-sm-0">
        <div className="row">
          <div
            className="col-12 col-md-9 col-lg-7 text-center m-auto service__m"
            // data-aos="fade-down"
            // data-aos-duration={1000}
          >
            <h2 className="global__heading m-0">
             Our Mission
            </h2>
           
          </div>
        </div>
        <div className="row align-items-xl-center">
          <div
            className="col-lg-6"
            // data-aos="fade-left"
            // data-aos-duration={1000}
          >
            <ul>
              {e?.our_mission_detail?.map(e=> <li className="org__li">
                <div className="org__li-img">
                  <img
                    className="org__li-img--icon"
                    src="assets/img/campain.svg"
                    alt=""
                  />
                </div>
                <div className="">
                  <h3 className="org__li-name">{e?.title || ''}</h3>
                  <p className="org__desc global__desc mt-2 mb-0">
                  {e?.description || ''}
                  </p>
                </div>
              </li>)}
             
              
            </ul>
          </div>
          <div
            className="col-lg-6 d-none d-sm-block mt-5 mt-lg-0"
            // data-aos="fade-right"
            // data-aos-duration={1000}
          >
            <img
              className="img-fluid"
              src={e?.image_url || ''} 
              alt="image"
            />
          </div>
        </div>
      </div>
      )}
      
    </div>
  );
}

export default Org;
