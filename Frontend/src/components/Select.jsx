// options: array of strings OR array of { value, label }
const Select = ({ label, id, options = [], error, className = '', ...props }) => {
  const inputId = id || props.name;
  return (
    <div className={`form-group ${className}`}>
      {label && <label htmlFor={inputId}>{label}</label>}
      <select id={inputId} className={`input select ${error ? 'has-error' : ''}`} {...props}>
        {options.map((option) => {
          const value = typeof option === 'string' ? option : option.value;
          const text = typeof option === 'string' ? option : option.label;
          return (
            <option key={value} value={value}>
              {text}
            </option>
          );
        })}
      </select>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
};

export default Select;
