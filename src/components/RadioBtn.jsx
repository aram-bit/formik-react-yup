import React from "react";

function RadioBtn({name,  formik, radioOptions }) {
  return (
    <div>
      {radioOptions.map((item) => (
        <React.Fragment key={item.value}>
          <input
            type="radio"
            id={item.value}
            name={name}
            value={item.value}
            onChange={formik.handleChange}
            checked={formik.values[name]===item.value}
          />
          <label htmlFor={item.value}>{item.label}</label>
          {formik.errors[name] && formik.touched[name] && (
            <div className="error">{formik.errors[name]}</div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

export default RadioBtn;
