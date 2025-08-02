import React from "react";
import InputFormik from "./InputFormik";
import { useFormik } from "formik";
import * as Yup from "yup";
function Form() {
  const onSubmit=(values)=>{
    console.log(values);
    
  }
  const initialValues = {
    name: "",
  };
const validationSchema=Yup.object({
  name:Yup.string().required("Name is required").min(6,"Name must be atleast 6 characters")
})
  const formik = useFormik({
    initialValues,
    validationSchema,onSubmit
  });
  return (
    <div className="form-container">
      <form className="form" onSubmit={formik.handleSubmit}>
        <InputFormik name="name" label="Full Name" formik={formik} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Form;
