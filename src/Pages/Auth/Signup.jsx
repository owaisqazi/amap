import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import Layout from "../../Layout/Layout";
import toast from "react-hot-toast";
import { useState } from "react";
import axiosInstance from "../../Utilities/axios";
import { ThreeCircles } from "react-loader-spinner";
import { useQueryClient } from "@tanstack/react-query";


const validationSchema = Yup.object().shape({
  name: Yup.string().required("name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(3, "Password must be at least 3 characters").required("Password is required"),
});

const Signup = () => {

  const queryClient = useQueryClient();

  const [loader, setLoader] = useState(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
      name: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoader(true);
      try {
        const formData = new FormData();
        formData.append("name", values.name);
        formData.append("email", values.email);
        formData.append("password", values.password);

        const response = await axiosInstance.post("userRegister", formData);
        console.log(response,'response')
        if (response?.data) {
          setLoader(false)
          toast.success("Signup Successfully");
          navigate("/signin");
        } else {
          toast.error(response?.data?.error);
          setLoader(false);
        }
      } catch (e) {
        setLoader(false);
        toast.error(e?.message ||e?.errors[0]);
      }
    },
  });

  return (
    <Layout>
      <div className="sign">
        <div className="container-fluid p-0">
          <div className="sign__layer">
            <div className="d-md-flex justify-content-between position-relative h-100">
              <div className="col-11 col-sm-10 col-md-8 col-lg-5 col-xl-4 m-auto sign__position py-5">
                <div className="sign__form">
                  <form onSubmit={formik.handleSubmit} className="" id="form">
                    <h4 className="sign__form-heading">Sign Up</h4>
                    <div className="sign__form-mb">
                      <label className="sign__form-label">
                        User Name <span className="text-danger">*</span>
                      </label>
                      <input
                        className="form-control sign__form-input"
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.name}
                      />
                      {formik.touched.name && formik.errors.name ? (
                        <span className="sign__text text-danger">
                          {formik.errors.name}
                        </span>
                      ) : null}
                    </div>
                    <div className="sign__form-mb">
                      <label className="sign__form-label">
                        Email <span className="text-danger">*</span>
                      </label>
                      <input
                        className="form-control sign__form-input"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.email}
                      />
                      {formik.touched.email && formik.errors.email ? (
                        <span className="sign__text text-danger">
                          {formik.errors.email}
                        </span>
                      ) : null}
                    </div>
                    <div className="sign__form-mb">
                      <label className="sign__form-label">
                        Password <span className="text-danger">*</span>
                      </label>
                      <input
                        className="form-control sign__form-input"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.password}
                      />
                      {formik.touched.password && formik.errors.password ? (
                        <span className="sign__text text-danger">
                          {formik.errors.password}
                        </span>
                      ) : null}
                    </div>
                    <div className="col-10 col-sm-12 m-auto">
                      <button
                        type="submit"
                        className="btn menu__btn menu__btn-up mb-3 mx-3 mb-lg-0"
                        disabled={loader}
                      >
                        {loader ? (
                          <ThreeCircles
                            visible={true}
                            height="25"
                            color="#fff"
                            ariaLabel="three-circles-loading"
                          />
                        ) : (
                          "Sign Up"
                        )}
                      </button>
                    </div>
                    <div className="sign__text text-center pt-2">
                      Already have an account?{" "}
                      <Link className="sign__form-link" to="/signin">
                        Sign In
                      </Link>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Signup;
