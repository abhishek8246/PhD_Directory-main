import React from 'react';
import { Link } from 'react-router-dom';
import '../styles.css'; // ensure this is imported

const Navbar = () => {
  return (
    <nav className="custom-navbar">
      <div className="navbar-left">
        <span className="navbar-brand">PhD STUDENTS</span>
      </div>
      <div className="navbar-right">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/admin" className="nav-link">Admin Panel</Link>
      </div>
    </nav>
  );
};

export default Navbar;