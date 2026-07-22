import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Helper to check if a link is active
  const isActive = (path) => location.pathname === path ? 'active' : '';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardPath = () => {
    if (!user) return '/';
    if (user.role === 'admin') return '/admin';
    if (user.role === 'teacher') return '/teacher';
    if (user.role === 'student') return '/student';
    return '/';
  };

  // Check if we are inside a dashboard view (admin, teacher, student subpaths)
  // If we are in a dashboard view, we shouldn't show the standard landing navbar (sidebars are used instead)
  const isDashboard = location.pathname.startsWith('/admin') ||
    location.pathname.startsWith('/teacher') ||
    location.pathname.startsWith('/student');

  if (isDashboard) return null;

  return (
    <nav className="navbar navbar-expand-lg navbar-custom sticky-top">
      <div className="container">
        <Link className="navbar-brand text-gradient d-flex align-items-center gap-2" to="/">
          <img src="/logo.png" alt="HomeTutor Logo" style={{ height: '35px', borderRadius: '4px' }} />
          <span>HomeTutor</span>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className={`nav-link nav-link-custom ${isActive('/')}`} to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link nav-link-custom ${isActive('/about')}`} to="/about">About Us</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link nav-link-custom ${isActive('/tutors')}`} to="/tutors">Find Tutors</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link nav-link-custom ${isActive('/services')}`} to="/services">Services</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link nav-link-custom ${isActive('/contact')}`} to="/contact">Contact</Link>
            </li>
          </ul>
          <ul className="navbar-nav align-items-center">
            {user ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link nav-link-custom fw-semibold" to={getDashboardPath()}>
                    Dashboard ({user.name})
                  </Link>
                </li>
                <li className="nav-item ms-2">
                  <button onClick={handleLogout} className="btn btn-premium-primary py-1.5 px-3">Logout</button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link nav-link-custom" to="/login">Login</Link>
                </li>
                <li className="nav-item ms-2">
                  <Link className="btn btn-premium-primary py-1.5 px-3 text-white" to="/register">Register</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
