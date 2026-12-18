import { useState } from 'react';
import Icon from './Icon';

// Text input with label, optional icon and error text.
// For type="password" a show/hide button is added automatically.
const Input = ({ label, id, icon, error, type = 'text', className = '', ...props }) => {
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  const inputId = id || props.name;

  return (
    <div className={`form-group ${className}`}>
      {label && <label htmlFor={inputId}>{label}</label>}
      <div className={`input-wrap ${error ? 'has-error' : ''}`}>
        {icon && <Icon name={icon} size={18} className="input-icon" />}
        <input
          id={inputId}
          type={isPassword && visible ? 'text' : type}
          className={`input ${icon ? 'with-icon' : ''} ${isPassword ? 'with-toggle' : ''}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            className="input-toggle"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Hide password' : 'Show password'}
          >
            <Icon name={visible ? 'eyeOff' : 'eye'} size={18} />
          </button>
        )}
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
};

export default Input;
