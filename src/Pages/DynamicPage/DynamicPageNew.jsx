import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import DOMPurify from "dompurify";   // ✅ import sanitizer
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";
import Join from "../../Components/Join/Join";

function DynamicPageNew() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [searchParams] = useSearchParams();
  const title = searchParams.get("title") || "";
  const description = searchParams.get("description") || "";

  // ✅ Sanitize before injecting into DOM
  const safeDescription = DOMPurify.sanitize(description);

  return (
    <Layout>
      <Banner name={title} />
      <div className="text-gray-700 m-5">
        <div
        className="text-gray-700"
        dangerouslySetInnerHTML={{ __html: safeDescription }}
      />
      </div>
      <Join />
    </Layout>
  );
}

export default DynamicPageNew;
