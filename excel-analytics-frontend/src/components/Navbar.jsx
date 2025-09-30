import React from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { FiLogOut } from 'react-icons/fi';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    // 1. Remove the token and user info from the browser's storage
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    // 2. Redirect the user to the login page
    navigate('/login');
  };

  // Don't render the navbar on the login or register pages
  if (location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/20 backdrop-blur-lg border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo or App Name */}
        <Link to="/dashboard" className="text-xl font-bold text-white">
          DataViz AI
        </Link>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-white/10 rounded-lg hover:bg-red-500/50 transition-colors"
        >
          <FiLogOut />
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;