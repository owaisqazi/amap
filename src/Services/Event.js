import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Utilities/axios";



const fetchUpcomingEvent = async () => {
    const Upcomingdata = await axiosInstance.get(
      "user/event"
    );
    console.log(Upcomingdata?.data,'Upcomingdata--');
    return Upcomingdata;
  };

export const useUpcomingvents=()=>{
   const query= useQuery({
        queryKey: ["UpcomingEvents"],
        queryFn: fetchUpcomingEvent,
        staleTime: 10 * 60 * 1000,
        cacheTime: 10 * 60 * 1000,
      });
      return query;
}

const fetchAllEvent = async () => {
  const {data} = await axiosInstance.get(
    "event"
  );
  return data;
};
export const useAllEvents=()=>{
   const query= useQuery({
        queryKey: ["allEvents"],
        queryFn: fetchAllEvent,
        staleTime: 10 * 60 * 1000,
        cacheTime: 10 * 60 * 1000,
      });
      return query;
}