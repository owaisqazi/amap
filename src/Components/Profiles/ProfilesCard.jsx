import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import { useFormik } from "formik";
import * as Yup from "yup";
import { ThreeCircles } from "react-loader-spinner";
import { useAllProfiles } from "../../Services/Profile";
import axiosInstance from "../../Utilities/axios";
import toast, { Toaster } from "react-hot-toast";
const ProfilesCard = ({ userdata }) => {
  const { refetch } = useAllProfiles();
  const { user, imagepath } = userdata;

  const profileImage = user.image
    ? `${imagepath}${user.image}`
    : "https://via.placeholder.com/150";
  const [show, setShow] = useState(false);
  const [loader, setLoader] = useState(false);
  const [imagePreview, setImagePreview] = useState(profileImage);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    address: Yup.string().required("Address is required"),
    city: Yup.string().required("City is required"),
    country: Yup.string().required("Country is required"),
    state: Yup.string().required("State is required"),
    zipcode: Yup.string().required("Zipcode is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: user?.name || "",
      email: user?.email || "",
      address: user?.address || "",
      city: user?.city || "",
      country: user?.country || "",
      state: user?.state || "",
      zipcode: user?.zipcode || "",
      image:null, // Formik field to hold the image
      id: user?.id, // Formik field to hold the image
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoader(true);
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("email", values.email);
      formData.append("address", values.address);
      formData.append("city", values.city);
      formData.append("country", values.country);
      formData.append("state", values.state);
      formData.append("zipcode", values.zipcode);
      formData.append("_method", "put");
      console.log(values.image, "values.image");
      if (values.image) {
        // Only append image if it's not null
        formData.append("image", values.image);
      }
      try {
        const response = await axiosInstance.post(
          `user/profile/${user?.id}`,
          formData
        );
        refetch();
        console.log(response, "response.status");
        if (response.status) {
          toast.success("Profile updated successfully");
          handleClose();
        }
      } catch (error) {
        console.log(error?.message, "error");
        toast.error(error?.message);
      } finally {
        setLoader(false);
      }
    },
  });
  const fileInputRef = useRef(null);
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file)); // Update the image preview
      formik.setFieldValue("image", file); // Update Formik's image field
      event.target.value = null; // Reset the file input value
    }
  };

  const handleImageClick = () => {
    fileInputRef.current.click(); // Trigger file input click
  };

  return (
    <>
      <div className="student-profile py-2">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="card shadow-sm">
                <div className="card-header bg-transparent text-center">
                  <img
                    className="profile_img"
                    src={profileImage}
                    alt={user?.name}
                    style={{
                      width: "150px",
                      height: "150px",
                      objectFit: "cover",
                      borderRadius: "50%",
                    }}
                  />
                </div>
                <Link
                  className="join__card-layer--btn global__btn m-2 text-center"
                  onClick={handleShow}
                >
                  Edit Profile
                </Link>
                <div className="card-body">
                  <p className="mb-0">
                    <strong className="pr-1">Name:</strong> {user?.name}
                  </p>
                  <p className="mb-0">
                    <strong className="pr-1">Email:</strong> {user?.email}
                  </p>
                  <p className="mb-0">
                    <strong className="pr-1">Address:</strong> {user?.address}
                  </p>
                  <p className="mb-0">
                    <strong className="pr-1">City:</strong> {user?.city}
                  </p>
                  <p className="mb-0">
                    <strong className="pr-1">Country:</strong> {user?.country}
                  </p>
                  <p className="mb-0">
                    <strong className="pr-1">State:</strong> {user?.state}
                  </p>
                </div>
              </div>
            </div>

            {/* Subscription and Plan Information */}
            <div className="col-lg-8">
              <div className="card shadow-sm">
                <div className="card-header bg-transparent border-0">
                  <h3 className="mb-0">
                    <i className="far fa-clone pr-1"></i> Subscription
                    Information
                  </h3>
                </div>
                <div className="card-body pt-0">
                  <table className="table table-bordered">
                    <tbody>
                      <tr className="border-0">
                        <th className="border-0" width="30%">
                          Start Date
                        </th>
                        <td className="border-0" width="2%"></td>
                        <td className="border-0">
                          {user?.subscription?.start_date || "N/A"}
                        </td>
                      </tr>
                      <tr className="border-0">
                        <th className="border-0" width="30%">
                          Expiry Date
                        </th>
                        <td className="border-0" width="2%"></td>
                        <td className="border-0">
                          {user?.subscription?.expiry_date || "N/A"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="card shadow-sm mt-2">
                <div className="card-header bg-transparent border-0">
                  <h3 className="mb-0">
                    <i className="far fa-clone pr-1"></i> Plan Information
                  </h3>
                </div>
                <div className="card-body pt-0">
                  <table className="table table-bordered">
                    <tbody>
                      <tr className="border-0">
                        <th className="border-0" width="30%">
                          Name
                        </th>
                        <td className="border-0" width="2%"></td>
                        <td className="border-0">
                          {user?.subscription?.plan?.name || "N/A"}
                        </td>
                      </tr>
                      <tr className="border-0">
                        <th className="border-0" width="30%">
                          Description
                        </th>
                        <td className="border-0" width="2%"></td>
                        <td className="border-0">
                          {user?.subscription?.plan?.description || "N/A"}
                        </td>
                      </tr>
                      <tr className="border-0">
                        <th className="border-0" width="30%">
                          Price
                        </th>
                        <td className="border-0" width="2%"></td>
                        <td className="border-0">
                          {user?.subscription?.plan?.price || "N/A"}$
                        </td>
                      </tr>
                      {/* <tr className="border-0">
                        <th className="border-0" width="30%">Slug</th>
                        <td className="border-0" width="2%"></td>
                        <td className="border-0">{user?.subscription?.plan?.slug||"N/A"}</td>
                      </tr>
                      <tr className="border-0">
                        <th className="border-0" width="30%">Status</th>
                        <td className="border-0" width="2%"></td>
                        <td className="border-0">{user?.subscription?.plan?.status||"N/A"}</td>
                      </tr> */}
                      <tr className="border-0">
                        <th className="border-0" width="30%">
                          Period
                        </th>
                        <td className="border-0" width="2%"></td>
                        <td className="border-0">
                          {user?.subscription?.plan?.period || "N/A"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Edit Profile Modal */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={formik.handleSubmit}>
            {/* Image Upload and Preview */}
            <Form.Group controlId="formImage" className="mb-3">
              <Form.Label
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div
                  onClick={handleImageClick}
                  style={{
                    cursor: "pointer",
                    width: "150px",
                    height: "150px",
                    objectFit: "cover",
                    borderRadius: "50%",
                    backgroundImage: `url(${imagePreview})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                ></div>
              </Form.Label>
              <Form.Control
                type="file"
                name="image"
                ref={fileInputRef}
                onChange={handleImageChange}
                style={{ display: "none" }}
                isInvalid={formik.touched.image && !!formik.errors.image}
              />
              <Form.Control.Feedback type="invalid">
                {formik.errors.image}
              </Form.Control.Feedback>
            </Form.Group>

            {/* Name Input */}
            <div className="row">
              {/* Address Input */}
              <div className="col-md-6">
                <Form.Group className="mb-3" controlId="formName">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.name}
                    isInvalid={formik.touched.name && !!formik.errors.name}
                  />
                  <Form.Control.Feedback type="invalid">
                    {formik.errors.name}
                  </Form.Control.Feedback>
                </Form.Group>
              </div>
              {/* Email Input */}
              <div className="col-md-6">
                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                    isInvalid={formik.touched.email && !!formik.errors.email}
                  />
                  <Form.Control.Feedback type="invalid">
                    {formik.errors.email}
                  </Form.Control.Feedback>
                </Form.Group>
              </div>
              {/* Address Input */}
              <div className="col-md-6">
                <Form.Group className="mb-3" controlId="formAddress">
                  <Form.Label>Address</Form.Label>
                  <Form.Control
                    type="text"
                    name="address"
                    placeholder="Enter your address"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.address}
                    isInvalid={
                      formik.touched.address && !!formik.errors.address
                    }
                  />
                  <Form.Control.Feedback type="invalid">
                    {formik.errors.address}
                  </Form.Control.Feedback>
                </Form.Group>
              </div>

              {/* City Input */}
              <div className="col-md-6">
                <Form.Group className="mb-3" controlId="formCity">
                  <Form.Label>City</Form.Label>
                  <Form.Control
                    type="text"
                    name="city"
                    placeholder="Enter your city"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.city}
                    isInvalid={formik.touched.city && !!formik.errors.city}
                  />
                  <Form.Control.Feedback type="invalid">
                    {formik.errors.city}
                  </Form.Control.Feedback>
                </Form.Group>
              </div>

              {/* Country Input */}
              <div className="col-md-6">
                <Form.Group className="mb-3" controlId="formCountry">
                  <Form.Label>Country</Form.Label>
                  <Form.Control
                    type="text"
                    name="country"
                    placeholder="Enter your country"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.country}
                    isInvalid={
                      formik.touched.country && !!formik.errors.country
                    }
                  />
                  <Form.Control.Feedback type="invalid">
                    {formik.errors.country}
                  </Form.Control.Feedback>
                </Form.Group>
              </div>

              {/* State Input */}
              <div className="col-md-6">
                <Form.Group className="mb-3" controlId="formState">
                  <Form.Label>State</Form.Label>
                  <Form.Control
                    type="text"
                    name="state"
                    placeholder="Enter your state"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.state}
                    isInvalid={formik.touched.state && !!formik.errors.state}
                  />
                  <Form.Control.Feedback type="invalid">
                    {formik.errors.state}
                  </Form.Control.Feedback>
                </Form.Group>
              </div>
            </div>

            <Form.Group className="mb-3" controlId="formZipcode">
              <Form.Label>Zipcode</Form.Label>
              <Form.Control
                type="text"
                name="zipcode"
                placeholder="Enter your zipcode"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.zipcode}
                isInvalid={formik.touched.zipcode && !!formik.errors.zipcode}
              />
              <Form.Control.Feedback type="invalid">
                {formik.errors.zipcode}
              </Form.Control.Feedback>
            </Form.Group>
            <div className="d-flex justify-content-end">
              <button
                type="submit"
                className="btn menu__btn menu__btn-up mb-3 mb-lg-0"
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
                  "Edit Profile"
                )}
              </button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default ProfilesCard;
