import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import Icon from './Icon';
import { useAuth } from '../context/AuthContext';

// Top navigation bar for the public pages (landing, login, register)
const Navbar = () => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar glass">
      <div className="container navbar-inner">
        <Logo />

        <button className="icon-btn navbar-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <Icon name={open ? 'x' : 'menu'} size={22} />
        </button>

        <nav className={`navbar-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          <a href="/#features">Features</a>
          <a href="/#categories">Categories</a>
          <a href="/#how-it-works">How it works</a>
          {user ? (
            <Link to="/dashboard" className="btn btn-primary btn-sm">Go to Dashboard</Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
