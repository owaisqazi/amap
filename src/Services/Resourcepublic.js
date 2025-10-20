import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Utilities/axios";



const fetchAllResourcePublic = async () => {
    const {data} = await axiosInstance.get(
      "resource-page"
    );
    return data;
  };

export const useAllResourcesPublic=()=>{
   const query= useQuery({
        queryKey: ["allResourcepublic"],
        queryFn: fetchAllResourcePublic,
        staleTime: 2 * 60 * 1000,
        cacheTime: 2 * 60 * 1000,
      });
      return query;
}