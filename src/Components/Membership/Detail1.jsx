/* eslint-disable react/prop-types */
export default function Detail1({ data }) {
  const items = data?.filter((_, index) => index !== 0) || [] 
  console.log(items[0]?.title,'item--->')
  return (
    <div className="donation global__py">
      <div className="container p-sm-0">
         <>
          <div  className="row align-items-center justify-content-between py-3">
            <div className="col-12 col-md-9 col-lg-5">
              <h2 className="donation__heading global__heading">
                {items[0]?.title}
              </h2>
              <p className="donation__desc global__desc mb-3">
                {items[0]?.description}
              </p>
            </div>
            <div className="col-6 d-none d-lg-block position-relative">
              <div className="donation__img d-flex justify-content-center">
                <img
                  className="img-fluid donation__img-shape"
                  src={`https://amap.dev-hi.xyz/storage/section/${items[0]?.image}`}
                  alt="image"
                />
                <img
                  className="img-fluid"
                  src={`https://amap.dev-hi.xyz/storage/section/${items[0]?.image}`}
                  alt="image"
                />
              </div>
              <img
                className="donation__element2"
                src={"assets/img/element.png"}
                alt="image"
              />
            </div>
          </div>
          <div  className="row align-items-center justify-content-between py-3">
            <div className="col-6 d-none d-lg-block position-relative">
              <div className="donation__img d-flex justify-content-center">
                <img
                  className="img-fluid donation__img-shape"
                  src={`https://amap.dev-hi.xyz/storage/section/${items[1]?.image}`}
                  alt="image"
                />
                <img
                  className="img-fluid"
                  src={`https://amap.dev-hi.xyz/storage/section/${items[1]?.image}`}
                  alt="image"
                />
              </div>
              <img
                className="donation__element2"
                src={"assets/img/element.png"}
                alt="image"
              />
            </div>
            <div className="col-12 col-md-9 col-lg-5">
              <h2 className="donation__heading global__heading">
                {items[1]?.title}
              </h2>
              <p className="donation__desc global__desc mb-3">
                {items[1]?.description}
              </p>
            </div>
          </div>
         </>
      </div>
    </div>
  );
}
