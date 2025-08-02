import React from "react";
import InputFormik from "./InputFormik";
import { useFormik } from "formik";
import * as Yup from "yup";
function Form() {
  const onSubmit = (values) => {
    console.log(values);
  };
  const initialValues = {
    name: "",
    email:"",
    phoneNumber:""
  };
  const validationSchema = Yup.object({
    name: Yup.string()
      .required("Name is required")
      .min(6, "Name must be atleast 6 characters"),
    email: Yup.string()
      .required("email address is required")
      .matches(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
        "Invalid email format"
      ),
    phoneNumber: Yup.string()
      .required("phoneNumber is required")
      .matches(/^[0-9]{11}$/, "phone number is invalid").nullable(),
  });
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });
  return (
    <div className="form-container">
      <form className="form" onSubmit={formik.handleSubmit}>
        <InputFormik name="name" label="Full Name" formik={formik} />
        <InputFormik name="email" label="Email address" formik={formik} />
        <InputFormik name="phoneNumber" label="Phone Number" formik={formik} />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Form;
