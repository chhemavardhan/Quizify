import Card from './Card';
import Icon from './Icon';

// Small card with a big number, used on both dashboards
const StatCard = ({ icon, label, value, hint }) => (
  <Card hover className="stat-card">
    <div className="stat-icon">
      <Icon name={icon} size={22} />
    </div>
    <div>
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
      {hint && <p className="stat-hint">{hint}</p>}
    </div>
  </Card>
);

export default StatCard;
