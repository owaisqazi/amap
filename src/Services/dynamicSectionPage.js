import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Utilities/axios";



const fetchAllDynamicSectionPage = async () => {
    const {data} = await axiosInstance.get("dynamic-section-page");
    console.log(data,'dynamic-section-page===>>')
    return data;
  };

export const useAllDynamicSectionPage=()=>{
   const query= useQuery({
        queryKey: ["allDynamicSectionPage"],
        queryFn: fetchAllDynamicSectionPage,
        staleTime: 2 * 60 * 1000,
        cacheTime: 2 * 60 * 1000,
      });
      return query;
}