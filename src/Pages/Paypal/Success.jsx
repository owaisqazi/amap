/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from "react";
import { useLocation, useParams} from "react-router-dom";
import Layout from "../../Layout/Layout";
import axios from "axios";
import toast from "react-hot-toast";
import PaypalCard from "../../Components/Paypal/PaypalCard";

const Success = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const token = searchParams.get("token");
  const { id } = useParams();

  const handleSuccess = () => {
    axios
      .get(
        `https://amap.dev-hi.xyz/api/subscriptions/paypal/payment/success/${id}?token=${token}`
      )
      .then(function (response) {
        toast.success(response?.data?.message, { duration: 5000 });
      })
    
      .catch(function (error) {
        console.log(error);
      });
  };

  useEffect(() => {
    handleSuccess();
  }, []);

  return (
    <Layout>
      <PaypalCard
        message="Your payment was successful"
        helper='We Have Received The Order As Soon As Complete Your order Will Be Deliver to Your Email'
        clas=""
      />
    </Layout>
  );
};

export default Success;
