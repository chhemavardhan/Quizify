import { NavLink, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import Icon from './Icon';
import { useAuth } from '../context/AuthContext';

const userLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: 'grid' },
  { to: '/quizzes', label: 'Quizzes', icon: 'book' },
  { to: '/leaderboard', label: 'Leaderboard', icon: 'trophy' },
  { to: '/profile', label: 'My Profile', icon: 'user' }
];

const adminLinks = [
  { to: '/admin', label: 'Admin Dashboard', icon: 'chart', end: true },
  { to: '/admin/quizzes', label: 'Manage Quizzes', icon: 'layers' },
  { to: '/admin/users', label: 'Manage Users', icon: 'users' }
];

// Side menu of the logged in area. On mobile it slides in from the left.
const Sidebar = ({ open, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const renderLinks = (links) =>
    links.map((link) => (
      <NavLink
        key={link.to}
        to={link.to}
        end={link.end}
        onClick={onClose}
        className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
      >
        <Icon name={link.icon} size={19} />
        <span>{link.label}</span>
      </NavLink>
    ));

  return (
    <>
      <div className={`sidebar-backdrop ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-head">
          <Logo to="/dashboard" light />
          <button className="icon-btn sidebar-close" onClick={onClose} aria-label="Close menu">
            <Icon name="x" size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <p className="sidebar-title">Menu</p>
          {renderLinks(userLinks)}

          {user?.role === 'admin' && (
            <>
              <p className="sidebar-title">Admin</p>
              {renderLinks(adminLinks)}
            </>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <span className="avatar">{user?.name?.charAt(0).toUpperCase()}</span>
            <div>
              <p className="sidebar-user-name">{user?.name}</p>
              <p className="sidebar-user-role">{user?.role === 'admin' ? 'Administrator' : 'Student'}</p>
            </div>
          </div>
          <button className="sidebar-link logout" onClick={handleLogout}>
            <Icon name="logout" size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
