/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from "react";
import Layout from "../../Layout/Layout";
import axios from "axios";
import toast from "react-hot-toast";
import {  useParams } from "react-router-dom";
import PaypalCard from "../../Components/Paypal/PaypalCard";

const Errors = () => {
  const { id } = useParams();

  const handleError = () => {
    axios
      .get(
        `https://amap.dev-hi.xyz/api//subscriptions/paypal/payment/fail/${id}`
      )
      .then(function (response) {
        toast.success(response?.data?.message, { duration: 5000 });
      })
     
      .catch(function (error) {
        console.log(error);
      });
  };

  useEffect(() => {
    handleError();
  }, []);

  return (
    <Layout>
  <PaypalCard message='Your payment failed' helper='Try again later' clas='_failed'/>
    </Layout>
  );
};

export default Errors;
