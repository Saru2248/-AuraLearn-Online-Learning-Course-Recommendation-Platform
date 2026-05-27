import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BookOpen, LogOut, LayoutDashboard, Compass, BookOpenCheck, User } from 'lucide-react';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoutClick = () => {
    onLogout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <BookOpen className="text-indigo-400" size={28} color="#6366f1" />
        <span className="gradient-text">AuraLearn</span>
      </Link>

      <div className="nav-links">
        {user ? (
          <>
            <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </Link>
            <Link to="/courses" className={`nav-link ${isActive('/courses') ? 'active' : ''}`}>
              <Compass size={18} />
              <span>Explore</span>
            </Link>
            <Link to="/enrolled" className={`nav-link ${isActive('/enrolled') ? 'active' : ''}`}>
              <BookOpenCheck size={18} />
              <span>My Learning</span>
            </Link>
            
            <div className="nav-user">
              <span className="profile-badge">
                <User size={14} />
                {user.username}
              </span>
              <button onClick={handleLogoutClick} className="btn btn-secondary btn-danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                <LogOut size={14} />
                <span>Logout</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <Link to="/login" className={`nav-link ${isActive('/login') ? 'active' : ''}`}>
              <span>Login</span>
            </Link>
            <Link to="/register" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem' }}>
              <span>Sign Up</span>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
