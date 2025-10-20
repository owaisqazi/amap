import { useQuery } from "@tanstack/react-query";
import axios from "axios";



const fetchAllDynamicSection = async () => {
    const {data} = await axios.get(
      "https://amap.dev-hi.xyz/api/dynamic-section");
    console.log(data,'dynamic-section===>>')
    return data;
  };

export const useAllDynamicSection=()=>{
   const query= useQuery({
        queryKey: ["allDynamicSection"],
        queryFn: fetchAllDynamicSection,
        staleTime: 2 * 60 * 1000,
        cacheTime: 2 * 60 * 1000,
      });
      return query;
}