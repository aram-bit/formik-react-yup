import React from "react";

function Select({ name, selectOptions, formik }) {
  return (
    <div>
      <select name={name} {...formik.getFieldProps(name)}>
        {selectOptions.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
      {formik.errors[name] && formik.touched[name] && (
        <div className="error">{formik.errors[name]}</div>
      )}
    </div>
  );
}

export default Select;
