import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <div className="logo">CodeGenX</div>
      <ul className="nav-links">
        <li className={pathname === '/' ? 'active' : ''}>
          <Link to="/">Home</Link>
        </li>
        <li className={pathname === '/about' ? 'active' : ''}>
          <Link to="/about">About</Link>
        </li>
        <li className={pathname === '/dashboard' ? 'active' : ''}>
          <Link to="/dashboard">Dashboard</Link>
        </li>
        <li className={pathname === '/knowledge-map' ? 'active' : ''}>
          <Link to="/knowledge-map">Knowledge Map</Link>
        </li>
      </ul>
      <div className="auth-buttons">
        <Link to="/signin">
          <button className="sign-in">Sign In</button>
        </Link>
        <Link to="/register">
          <button className="register">Register</button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
