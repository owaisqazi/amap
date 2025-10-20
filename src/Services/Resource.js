import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Utilities/axios";



const fetchAllResource = async () => {
    const {data} = await axiosInstance.get(
      "user/resource-page"
    );
    return data;
  };

export const useAllResources=()=>{
   const query= useQuery({
        queryKey: ["allResources"],
        queryFn: fetchAllResource,
        staleTime: 2 * 60 * 1000,
        cacheTime: 2 * 60 * 1000,
      });
      return query;
}