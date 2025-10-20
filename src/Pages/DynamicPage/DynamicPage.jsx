import { useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";
import Join from "../../Components/Join/Join";
import { useAllNavbars } from "../../Services/Navbar";
import DynamicSection from "../../Components/DynamicSection/DynamicSection";
import { useAllResources } from "../../Services/Resource";
import { useAllResourcesPublic } from "../../Services/Resourcepublic";

function DynamicPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { name } = useParams();
  const [searchParams] = useSearchParams();
  const section = searchParams.get("section");

  const { data } = useAllNavbars();
  const { data: DataResources } = useAllResources();
  const { data: DataResourcesPublic } = useAllResourcesPublic();

  const accesstoken = localStorage.getItem("accesstoken");
  const resourceData = accesstoken ? DataResources : DataResourcesPublic;

  const dynamicData =
    section === "resource"
      ? resourceData?.page?.find(
        (e) => e?.slug?.toLowerCase() === name?.toLowerCase()
      )
      : data?.page?.find(
        (e) => e?.slug?.toLowerCase() === name?.toLowerCase()
      );
  console.log(dynamicData, section, 'dynamicData===>');
  return (
    <Layout>
      <Banner name={dynamicData?.name} />
      {dynamicData?.sections?.map((e, i) => (
        <DynamicSection sectionData={e} key={i} index={i} />
      ))}
      {/* <Donation sectionData={data?.page?.find((e) => e?.section === name) || {}}/> */}
      {/* <Detail data={data1}/> */}
      <Join />
    </Layout>
  );
}

export default DynamicPage;
