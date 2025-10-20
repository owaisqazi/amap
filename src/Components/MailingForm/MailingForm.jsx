import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { data } from "../../Utilities/MailingFormField";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { ThreeCircles } from "react-loader-spinner";

export default function MailingForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const validationSchema = Yup.object(
    data.reduce((acc, field) => {
      acc[field.key] =
        field.required && field.type === "radio"
          ? Yup.mixed()
              .oneOf([Yup.ref(field.key)], "Please select one option")
              .required("Please select any one")
          : field.required
          ? Yup.string().required(`Please fill out`)
          : Yup.string();
      return acc;
    }, {})
  );

  const formik = useFormik({
    initialValues: data.reduce((acc, field) => {
      acc[field.key] = field.type === "checkbox" ? 0 : ""; // Default checkbox to 0 (unchecked)
      return acc;
    }, {}),
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        const formData = new FormData();

        Object.keys(values).forEach((key) => {
          formData.append(key, values[key]);
        });

        const response = await axios.post(
          "https://amap.dev-hi.xyz/api/join-email",
          formData
        );
        console.log("Form Submitted", response.data);
        toast.success("Form submitted successfully!", { duration: 3000 });
        setLoading(false);
        resetForm();
        navigate("/");
      } catch (error) {
        setLoading(false);
        toast.error("There was an error submitting the form:", {
          duration: 5000,
        });
        console.error("There was an error submitting the form:", error);
      }
    },
  });

  console.log(formik.errors, "formik.errors");
  console.log(formik.values, "formik.values");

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
                  Subscribe to our Email list to be kept up to date on progress,
                  resources, events, opportunities and more!
                </h4>
                <hr className="form__border" />
              </div>
              <div className="row">
                {data.map((field, index) => (
                  <div key={index} className="form__mb">
                    {field.type === 'text' && <><label
                      className="form__ul-label form__ul-label--lg"
                      htmlFor={field.key}
                    >
                      {field.name}
                      {field?.required && (
                        <span className="text-danger ps-1">*</span>
                      )}
                    </label></>}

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

                    {field.type === "checkbox" && (
                       <> <input
                       type="checkbox"
                       id={field.key}
                       name={field.key}
                       checked={formik.values[field.key] === 1} 
                       onChange={(e) => {
                         formik.setFieldValue(
                           field.key,
                           e.target.checked ? 1 : 0
                         );
                       }}
                     />
                     {/* <span className="form__ul-label--checkmark form__ul-label--checkmark2" /> */}
                     <span className="ps-2">{field.name}</span></>
                    )}

                    {formik.errors[field.key] && formik.touched[field.key] && (
                      <div className="invalid-feedback">
                        {formik.errors[field.key]}
                      </div>
                    )}
                  </div>
                ))}
                <div
                  className="btn menu__btn menu__btn-up mb-3 mb-lg-0"
                  onClick={formik.handleSubmit}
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
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
