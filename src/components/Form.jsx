import React from "react";
import InputFormik from "./InputFormik";
import { useFormik } from "formik";
import * as Yup from "yup";
function Form() {
  const initialValues = {
    name: "",
  };
const validationSchema=Yup.object({
  name:Yup.string().required("Name is required")
})
  const formik = useFormik({
    initialValues,
    validationSchema,
  });
  return (
    <div className="form-container">
      <form className="form">
        <InputFormik name="name" label="Full Name" formik={formik} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Form;
