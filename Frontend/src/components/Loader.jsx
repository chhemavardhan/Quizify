// Spinner. "inline" is a tiny spinner for buttons, "fullPage" covers the whole screen.
const Loader = ({ size = 'md', inline = false, fullPage = false, text = '' }) => {
  const spinner = <span className={`spinner spinner-${size}`} role="status" aria-label="Loading" />;

  if (inline) return spinner;

  return (
    <div className={fullPage ? 'loader-page' : 'loader-block'}>
      {spinner}
      {text && <p className="loader-text">{text}</p>}
    </div>
  );
};

export default Loader;
