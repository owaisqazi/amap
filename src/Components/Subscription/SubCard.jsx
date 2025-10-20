/* eslint-disable react/prop-types */

import { useNavigate } from "react-router-dom";

const SubCard = ({ data }) => {
  const navigate = useNavigate();
  console.log(data, 'data--->')
  return (
    <>
      <div
        className="col-md-6 col-xl-4 pt-4"
      //   data-aos="fade-right"
      //   data-aos-duration={1000}
      >
        <div className="support__card1 global__white">
          <h1 className="support__card-heading1 global__heading">{`$${data?.price}/${data?.duration}${data?.period}`}</h1>

          <div className="">
            {data?.logo_url && (
              <div className="mb-2 text-center">
                <img
                  src={data.logo_url}
                  alt={data?.name}
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "contain",
                    borderRadius: "8px",
                  }}
                />
              </div>
            )}
            {data?.is_title_hide === 0 && (
              <h5 className="support__card1-heading global__heading">{data?.name}</h5>
            )}
            <p className="support__card1-desc global__desc mt-3 mb-3">
              {data?.description}
            </p>
            <div className="py-2" dangerouslySetInnerHTML={{ __html: data?.benefit || "" }} />
            <div className="py-2" dangerouslySetInnerHTML={{ __html: data?.expectation || "" }} />
            <div
              onClick={() => navigate(`/form?id=${data?.id}&status=${data?.status}`)}
              className="btn menu__btn menu__btn-up mb-3 mb-lg-0"
            >
              Sign up
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SubCard;
