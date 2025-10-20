/* eslint-disable react/prop-types */

export default function DynamicSection({ sectionData, index }) {
// const donation =
  //   sectionData?.homeDynamic?.find((e) => e?.section === "about us") || {};
  const isEven = index % 2 === 0;

  return (
    <div className="donation global__py" id={`section-${index}`}>
      <div className="container p-sm-0">
        <div
          className={`row align-items-center justify-content-between ${
            !isEven ? "flex-row-reverse" : ""
          }`}
        >
          <div className="col-12 col-lg-6 mb-4 mb-lg-0">
            <div
              dangerouslySetInnerHTML={{ __html: sectionData?.title || "" }}
            />
            <p className="donation__desc global__desc mb-3">
              {sectionData?.description || ""}
            </p>
          </div>
          <div className="col-12 col-lg-6">
            <div className="donation__img text-center">
              <img
                className="img-fluid rounded-3 shadow"
                src={sectionData?.image_url || ""}
                alt="section"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
