export function Input({ label, error, id, className = '', ...props }) {
  const inputId = id || props.name;
  return (
    <div className={`input-group ${className}`}>
      {label && <label htmlFor={inputId}>{label}</label>}
      <input id={inputId} {...props} />
      {error && <span className="input-error">{error}</span>}
    </div>
  );
}
