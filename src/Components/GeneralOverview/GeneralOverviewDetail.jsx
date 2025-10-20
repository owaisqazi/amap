/* eslint-disable react/prop-types */
export default function GeneralOverviewDetail({ data }) {
  // Use find to get the first item with page === "general overview"
  const overviewItem = data?.find((e) => e.page.toLowerCase() === "general overview")||{}

  return (
    <div className="donation global__py">
      <div className="container p-sm-0">
        <div className="row align-items-center justify-content-between">
          {overviewItem && (
            <div
              dangerouslySetInnerHTML={{ __html: overviewItem?.description || "" }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
