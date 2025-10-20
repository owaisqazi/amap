import axios from "axios";
const axiosInstance = axios.create({
  baseURL: 'https://amap.dev-hi.xyz/api/',
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accesstoken")
    return {
      ...config,
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
        Accept: "application/json",
        "Content-Type" : "mutlipart/form-data"
      }
    };
  },

  (error) => {
    console.error("Request Interceptor Error:", error);
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (res) => res,
  (error) =>
    Promise.reject(
      (error.response && error.response.data) || "Something Went Wrong"
    )
);
export default axiosInstance;