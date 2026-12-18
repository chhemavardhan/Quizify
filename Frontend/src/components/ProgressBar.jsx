// value is a number from 0 to 100
const ProgressBar = ({ value = 0, tone = 'blue', label }) => (
  <div className="progress" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
    <div className={`progress-fill progress-${tone}`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
  </div>
);

export default ProgressBar;
