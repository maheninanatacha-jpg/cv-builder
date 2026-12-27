import { useId } from "react";
function FormField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
  ...rest
}) {
  const id = useId();
  return (
    <div className="form-field">
        <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        required={required}
        {...rest}
      />
    </div>
  );
}

export default FormField;
