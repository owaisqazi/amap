import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Utilities/axios";



const fetchAllBox = async () => {
    const {data} = await axiosInstance.get(
      "dynamic-page-box"
    );
    return data;
  };

export const useAllBoxs=()=>{
   const query= useQuery({
        queryKey: ["allBoxs"],
        queryFn: fetchAllBox,
        staleTime: 2 * 60 * 1000,
        cacheTime: 2 * 60 * 1000,
      });
      return query;
}