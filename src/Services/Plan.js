import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Utilities/axios";



const fetchAllPlan = async () => {
    const {data} = await axiosInstance.get(
      "plans"
    );
    return data;
  };

export const useAllPlans=()=>{
   const query= useQuery({
        queryKey: ["allPlans"],
        queryFn: fetchAllPlan,
        staleTime: 2 * 60 * 1000,
        cacheTime: 2 * 60 * 1000,
      });
      return query;
}