export default function Input({ label, id, className = "", ...props }) {
  const inputId = id || props.name;
  return (
    <label className={`form-input ${className}`} htmlFor={inputId}>
      {label && <span>{label}</span>}
      <input id={inputId} {...props} />
    </label>
  );
}
