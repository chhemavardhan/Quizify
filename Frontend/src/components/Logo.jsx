import { Link } from 'react-router-dom';

// Brand logo: glowing "Q" badge + app name
const Logo = ({ to = '/', light = false }) => (
  <Link to={to} className={`logo ${light ? 'logo-light' : ''}`}>
    <span className="logo-mark">Q</span>
    <span className="logo-text">Quizify</span>
  </Link>
);

export default Logo;
