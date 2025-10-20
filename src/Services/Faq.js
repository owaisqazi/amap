import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Utilities/axios";



const fetchAllFaq = async () => {
    const {data} = await axiosInstance.get(
      "faq"
    );
    return data;
  };

export const useAllFaqs=()=>{
   const query= useQuery({
        queryKey: ["allFaqs"],
        queryFn: fetchAllFaq,
        staleTime: 10 * 60 * 1000,
        cacheTime: 10 * 60 * 1000,
      });
      return query;
}