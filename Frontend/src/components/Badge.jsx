// tone: blue | green | orange | red | gray
const Badge = ({ children, tone = 'blue', className = '' }) => (
  <span className={`badge badge-${tone} ${className}`}>{children}</span>
);

// Picks a colour for the difficulty label
export const difficultyTone = (difficulty) => {
  if (difficulty === 'easy') return 'green';
  if (difficulty === 'medium') return 'orange';
  return 'red';
};

export default Badge;
