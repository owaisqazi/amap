import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Utilities/axios";



const fetchAllNavbar = async () => {
    const {data} = await axiosInstance.get(
      "pages"
    );
    return data;
  };

export const useAllNavbars=()=>{
   const query= useQuery({
        queryKey: ["allNavbars"],
        queryFn: fetchAllNavbar,
        staleTime: 2 * 60 * 1000,
        cacheTime: 2 * 60 * 1000,
      });
      return query;
}