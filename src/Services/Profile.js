import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Utilities/axios";



const fetchAllProfile = async () => {
    const {data} = await axiosInstance.get(
      "user/profile"
    );
    console.log(data,'data');
    return data;
  };

export const useAllProfiles=()=>{
   const query= useQuery({
        queryKey: ["allProfiles"],
        queryFn: fetchAllProfile,
        staleTime: 10 * 60 * 1000,
        cacheTime: 10 * 60 * 1000,
      });
      return query;
}