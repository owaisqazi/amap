import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Utilities/axios";



const fetchAllMisson = async () => {
    const {data} = await axiosInstance.get(
      "home-our-mission"
    );
    return data
  };

export const useAllMissons=()=>{
   const query= useQuery({
        queryKey: ["allMissons"],
        queryFn: fetchAllMisson,
        staleTime: 2 * 60 * 1000,
        cacheTime: 2 * 60 * 1000,
      });
      return query;
}