import React from "react";

function Terms({ name, value, formik, id,label }) {
  return (
    <div>
      <input
        type="checkbox"
        name={name}
        id={id}
        value={value}
        onChange={formik.handleChange}
        checked={formik.values[name]}
      />
      <label htmlFor={id}>{label}</label>
       {formik.errors[name] && formik.touched[name] && (
        <div className="error">{formik.errors[name]}</div>
      )}
    </div>
  );
}

export default Terms;
