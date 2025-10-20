/* eslint-disable react/prop-types */

import SubCard from "./SubCard";
function OtherSubscription({ data }) {
  console.log(data, 'plan')

  return (
    <div className="cases global__py pb-5" id="casess">
      <div className="container p-sm-0">
        <div className="row">
          <div className="col-12 col-md-9 col-lg-6 text-center m-auto">
            {/* <h3 className="global__text">Our cases</h3> */}
            <h2 className="global__heading">Other Subscription Plan</h2>
          </div>
        </div>
        <div className="row">
          {data?.plans
            ?.filter((e) => e?.status !== "member ally" && e?.status !== "non member ally")
            .map((e, index) => (
              <SubCard key={index} data={e} />
            ))}
        </div>
      </div>
    </div>
  );
}

export default OtherSubscription;
