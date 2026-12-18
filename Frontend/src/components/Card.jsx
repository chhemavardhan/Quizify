// Glassmorphism card. Add "hover" for the lift-and-glow effect.
const Card = ({ children, hover = false, className = '', ...props }) => (
  <div className={`card glass ${hover ? 'card-hover' : ''} ${className}`} {...props}>
    {children}
  </div>
);

export default Card;
