import React, { useEffect, useState } from "react";
import InputFormik from "./InputFormik";
import { useFormik } from "formik";
import * as Yup from "yup";
import RadioBtn from "./RadioBtn";
import Select from "./Select";
import CheckBox from "./CheckBox";
import Terms from "./Terms";
import axios from "axios";
function Form() {
  const [formValues, setFormValues] = useState(null);
  useEffect(() => {
    axios
      .get("http://localhost:3000/users/1")
      .then((res) => setFormValues(res.data))
      .catch((err) => console.log(err));
  }, []);

  const onSubmit = (values) => {
    console.log(values);
  };
  const radioOptions = [
    { label: "Female", value: "0" },
    { label: "Male", value: "1" },
  ];
  const selectOptions = [
    { label: "Select Nationality...", value: "" },
    { label: "Iran", value: "IR" },
    { label: "United States", value: "USA" },
    { label: "France", value: "FR" },
  ];
  const checkboxOptions = [
    { label: "React.js", value: "React" },
    { label: "JavaScript", value: "Js" },
  ];
  const initialValues = {
    name: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    gender: "",
    nationality: "",
    intrests: [],
    terms: false,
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
      .matches(/^[0-9]{11}$/, "phone number is invalid")
      .nullable(),
    password: Yup.string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters long")
      .matches(/[a-z]/, "Password must contain at least one lowercase letter")
      .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
      .matches(/[0-9]/, "Password must contain at least one number")
      .matches(
        /[^a-zA-Z0-9]/,
        "Password must contain at least one special character"
      ),
    confirmPassword: Yup.string()
      .required("Confirm Password is required")
      .oneOf([Yup.ref("password"), null], "Passwords must match"),
    gender: Yup.string().required("Gender is required"),
    nationality: Yup.string().required("Nationality is required"),
    intrests: Yup.array()
      .min(1, "Select at least one option")
      .required("Required"),
    terms: Yup.boolean()
      .required("Accepting the website's terms and conditions is mandatory")
      .oneOf(
        [true],
        "Accepting the website's terms and conditions is mandatory"
      ),
  });
  const formik = useFormik({
    initialValues: formValues || initialValues,
    validationSchema,
    onSubmit,
    validateOnMount: true,
    enableReinitialize: true,
  });

  return (
    <div className="form-container">
      <form className="form" onSubmit={formik.handleSubmit}>
        <InputFormik name="name" label="Full Name" formik={formik} />
        <InputFormik name="email" label="Email address" formik={formik} />
        <InputFormik name="phoneNumber" label="Phone Number" formik={formik} />
        <InputFormik
          name="password"
          label="PassWord"
          formik={formik}
          type="password"
        />
        <InputFormik
          name="confirmPassword"
          label="Confirm Password"
          formik={formik}
          type="password"
        />
        <div className="btns">
          <RadioBtn name="gender" formik={formik} radioOptions={radioOptions} />
        </div>
        <Select
          name="nationality"
          formik={formik}
          selectOptions={selectOptions}
        />
        <CheckBox
          formik={formik}
          checkboxOptions={checkboxOptions}
          name="intrests"
        />
        <Terms
          formik={formik}
          label="I agree with terms"
          id="terms"
          name="terms"
          value={true}
        />
        <button type="submit" disabled={!formik.isValid}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default Form;
