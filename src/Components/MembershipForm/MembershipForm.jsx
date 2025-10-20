import { useFormik } from "formik";
import * as Yup from "yup";
import {  useNavigate, useSearchParams } from "react-router-dom";
import { data } from "../../Utilities/MemberFormField";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { ThreeCircles } from "react-loader-spinner";
import StripeCheckout from "react-stripe-checkout";

export default function DonateForm() {
  // const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const status = searchParams.get("status");

  console.log(id);    // Will output 8
  console.log(status); // Will output "membership"
  const navigate = useNavigate();

  const validationSchema = Yup.object(
    data.reduce((acc, field) => {
      if (field.required) {
        if (field.type === "radio") {
          acc[field.key] = Yup.string().required(`Please select ${field.name}`);
        } else {
          acc[field.key] = Yup.string().required(
            `Please fill out ${field.name}`
          );
        }
      }
      return acc;
    }, {})
  );

  // const formik = useFormik({
  //   initialValues: data.reduce((acc, field) => {
  //     acc[field.key] = "";
  //     return acc;
  //   }, {}),
  //   validationSchema,
  //   onSubmit: async (values, { resetForm }) => {
  //     try {
  //       console.log(values?.merchant, "0000>>");
  //       setLoading(true);
  //       const formData = new FormData();

  //       Object.keys(values).forEach((key) => {
  //         formData.append(key, values[key]);
  //       });
  //       let url = "https://amap.dev-hi.xyz/api/memberships";
  //       formData.append("plan_id", id);
  //       if (values?.merchant === "stripe") {
  //         url = "https://amap.dev-hi.xyz/api/subscriptions/stripe";
       
  //       }
  //       const response = await axios.post(url, formData, {
  //         headers: { "Content-Type": "multipart/form-data" },
  //       });
  //       if(response.data?.link){

  //         window.location.href=response.data?.link
  //       }
  //       else{
  //         toast.success("Form submitted successfully!", { duration: 3000 });
  //         setLoading(false);
  //         resetForm();
  //       }
  //       console.log("Form Submitted", response.data);
        
  //     } catch (error) {
  //       console.log(error,'error')
  //       setLoading(false);
  //       toast.error("There was an error submitting the form:", {
  //         duration: 5000,
  //       });
  //       console.error("There was an error submitting the form:", error);
  //     }
  //   },
  // });
  const formik = useFormik({
    initialValues: data.reduce((acc, field) => {
      acc[field.key] = "";
      return acc;
    }, {}),
    validationSchema,
    onSubmit: async (values,{resetForm}) => {
      setLoading(true);

      const formData = new FormData();
      Object.keys(values).forEach((key) => {
        formData.append(key, values[key]);
      });
      formData.append("plan_id", id);
      formData.append("status", status);
      try {
        if (values.merchant === "paypal") {
          const response = await axios.post(
            "https://amap.dev-hi.xyz/api/memberships",
            formData,
            { headers: { "Content-Type": "multipart/form-data" } }
          );
          if (response.data?.link) {
            resetForm()
            window.location.href = response.data.link; 
          }
        } 
      } catch (error) {
        setLoading(false);
        toast.error("Error submitting the form");
        console.error("Form Submission Error:", error);
      }
    },
  });

  const onToken = async (token) => {
    try {
      setLoading(true);
      const formData = new FormData();
      Object.keys(formik.values).forEach((key) => {
        formData.append(key, formik.values[key]);
      });
       formData.append("status", status);
      formData.append("plan_id", id);
      formData.append("source", token.id); 

      const response = await axios.post(
        "https://amap.dev-hi.xyz/api/subscriptions/stripe",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      if (response?.data?.status) {
        toast.success("Form submitted & Payment Sent Successfully!",{duration:3000});
        navigate('/')
      }
    } catch (error) {
      toast.error("Stripe payment failed");
      console.error("Stripe Error:", error);
    }
  };


  return (
    <div className="donate global__py pt-0">
      <div className="container p-sm-0">
        <div className="row">
          <div className="col-12 col-lg-8">
            <div className="col-md-10">
              <h2 className="global__heading"></h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12 col-lg-12">
            <form
              className="form mt-0 border-0 p-5"
              onSubmit={formik.handleSubmit}
            >
              <div className="form__mb">
                <h4 className="form__heading form__mb">
                  No personal or contact information, (Name, Address, Birthdate,
                  Phone, email, etc) will be shared without the expressed
                  consent of the member.
                </h4>
                <hr className="form__border" />
              </div>
              <div className="row">
                {data.map((field, index) => (
                  <div key={index} className="form__mb">
                    <label
                      className="form__ul-label form__ul-label--lg"
                      htmlFor={field.key}
                    >
                      {field.name}
                      {field?.required && (
                        <span className="text-danger ps-1">*</span>
                      )}
                    </label>

                    {field.type === "text" && (
                      <input
                        className={`form-control form__input ${
                          formik.errors[field.key] && formik.touched[field.key]
                            ? "is-invalid"
                            : ""
                        }`}
                        name={field.key}
                        type={field.type}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values[field.key]}
                      />
                    )}
                    {field.type === "date" && (
                      <input
                        className={`form-control form__input ${
                          formik.errors[field.key] && formik.touched[field.key]
                            ? "is-invalid"
                            : ""
                        }`}
                        name={field.key}
                        type={field.type}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values[field.key]}
                      />
                    )}
                    {/* {field.type === "file" && (
                      <input
                        className={`form-control form__input ${
                          formik.errors[field.key] && formik.touched[field.key]
                            ? "is-invalid"
                            : ""
                        }`}
                        name={field.key}
                        type="file"
                        onChange={(event) => {
                          formik.setFieldValue(
                            field.key,
                            event.currentTarget.files[0]
                          );
                        }}
                        onBlur={formik.handleBlur}
                      />
                    )} */}

                    {field.type === "textarea" && (
                      <textarea
                        className={`form-control form__input ${
                          formik.errors[field.key] && formik.touched[field.key]
                            ? "is-invalid"
                            : ""
                        }`}
                        cols={30}
                        rows={5}
                        name={field.key}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values[field.key]}
                      />
                    )}

                    {field.type === "radio" && field.option && (
                      <>
                        <ul className="form__ul">
                          {field.option.map((option) => (
                            <li key={option.value}>
                              <label className="form__ul-label form__ul-label--pointer">
                                <span className="form__ul-div d-block">
                                  {option.label}
                                  <input
                                    type="radio"
                                    name={field.key}
                                    value={option.value}
                                    onChange={(event) => {
                                      formik.setFieldValue(
                                        field.key,
                                        event.target.value
                                      );
                                      formik.setFieldTouched(
                                        field.key,
                                        true,
                                        true
                                      );
                                    }}
                                    checked={
                                      formik.values[field.key] === option.value
                                    }
                                  />
                                  <span className="form__ul-label--checkmark form__ul-label--checkmark---left" />
                                </span>
                              </label>
                            </li>
                          ))}
                        </ul>
                        {formik.errors[field.key] &&
                          formik.touched[field.key] && (
                            <div
                              className="invalid-feedback"
                              style={{ display: "block", color: "red" }}
                            >
                              {formik.errors[field.key]}
                            </div>
                          )}
                      </>
                    )}
                  </div>
                ))}
 

                {formik.values.merchant === "stripe" ? (
                  <StripeCheckout
                    token={onToken}
                    stripeKey="pk_test_51KKeaxERpgKKkr1sNMV4NZCdzz2aU9ktQIfyCUBjMqjkOY7pYro9x7ET400HZYzOSlvqCKuWxb1huLwBoEWXFnau00sFQweIJC"                   
                  >
                    <button
                      type="submit"
                      className="btn menu__btn menu__btn-up mb-3 mx-3 mb-lg-0"
                      disabled={loading}
                    >
                      {loading ? (
                        <ThreeCircles
                          visible={true}
                          height="25"
                          color="#fff"
                          ariaLabel="three-circles-loading"
                        />
                      ) : (
                        "Submit"
                      )}
                    </button>
                  </StripeCheckout>
                ) : (
                  <button
                  type="submit"
                  className="btn menu__btn menu__btn-up mb-3 mx-3 mb-lg-0"
                  disabled={loading}
                >
                  {loading ? (
                    <ThreeCircles
                      visible={true}
                      height="25"
                      color="#fff"
                      ariaLabel="three-circles-loading"
                    />
                  ) : (
                    "paypal Submit"
                  )}
                </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}


