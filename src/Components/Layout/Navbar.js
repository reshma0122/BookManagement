import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserAuth } from '../User/UserAuth';
import './Navbar.css';

function Navbar() {
  const { user, logout } = useContext(UserAuth);
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    localStorage.removeItem('user');
    nav('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-items">
        <Link to="/books" className="navbar-link">Home</Link>
        {user ? (
          <>
            <Link to="/add" className="navbar-link">Add Book</Link>
            <button className="btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar-link">Login</Link>
            <Link to="/register" className="navbar-link">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;