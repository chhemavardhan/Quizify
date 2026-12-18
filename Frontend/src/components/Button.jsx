import Loader from './Loader';

// variant: primary | secondary | ghost | danger | success      size: sm | md | lg
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  block = false,
  type = 'button',
  className = '',
  disabled,
  ...props
}) => (
  <button
    type={type}
    className={`btn btn-${variant} btn-${size} ${block ? 'btn-block' : ''} ${className}`}
    disabled={disabled || loading}
    {...props}
  >
    {loading && <Loader size="sm" inline />}
    {children}
  </button>
);

export default Button;
