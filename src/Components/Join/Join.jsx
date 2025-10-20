import { useNavigate } from "react-router-dom";

export default function Join() {

  const navigate=useNavigate()
  return (
    <div className="join">
      <div className="container p-sm-0">
        <div className="row">
          <div className="card join__card">
            <img
              src="assets/img/BG-Element.png"
              className="img-fluid join__card-img"
              alt="image"
            />
            <div className="card-img-overlay join__card-layer">
              <div className="col-11 col-md-7">
                <h6 className="join__heading global__heading">Join Us Now!
               
                </h6>
                <h3 className="join__text global__text"> We aim to be informative, engaging, and effective collaborating with organizations that align with our mission</h3>
                <div className="d-md-flex justify-content-center d-block">
                <a className="join__card-layer--btn global__btn m-2" href='https://drive.google.com/file/d/1O_pnbgteNO4-KpRDydN23wYM613Bt2N8/view' target='_blank' >
                Access By Laws Here
                </a>
                <button className="join__card-layer--btn global__btn m-2" onClick={()=>navigate('/mailing')}>
                Join Our Mailing List
                </button>
                <button className="join__card-layer--btn global__btn m-2" onClick={()=>navigate('/membership')}>
                  Join Us
                </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
