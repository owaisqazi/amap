import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Utilities/axios";



const fetchAllPageDescription = async () => {
    const {data} = await axiosInstance.get(
      "dynamic-page"
    );
    console.log(data,'dynamic-page===>>')
    return data;
  };

export const useAllPageDescription=()=>{
   const query= useQuery({
        queryKey: ["allPageDescription"],
        queryFn: fetchAllPageDescription,
        staleTime: 2 * 60 * 1000,
        cacheTime: 2 * 60 * 1000,
      });
      return query;
}