import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Remove the token and user info from the browser's storage
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    // 2. Redirect the user to the login page
    navigate('/login');
  };

  return (
    <nav>
      {/* ... other navbar links like Home, Dashboard, etc. ... */}
      
      <button 
        onClick={handleLogout} 
        className="logout-button-style" // Add your styling here
      >
        Logout
      </button>
    </nav>
  );
}

export default Navbar;