const Textarea = ({ label, id, error, className = '', rows = 3, ...props }) => {
  const inputId = id || props.name;
  return (
    <div className={`form-group ${className}`}>
      {label && <label htmlFor={inputId}>{label}</label>}
      <textarea id={inputId} rows={rows} className={`input textarea ${error ? 'has-error' : ''}`} {...props} />
      {error && <p className="field-error">{error}</p>}
    </div>
  );
};

export default Textarea;
