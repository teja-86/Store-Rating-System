import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, User, Store, Users, Settings, Menu, X } from 'lucide-react';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'admin': return '/admin/dashboard';
      case 'user': return '/user/dashboard';
      case 'store_owner': return '/store-owner/dashboard';
      default: return '/login';
    }
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
   <header className="sticky top-0 z-50 backdrop-blur-md bg-gradient-to-r from-emerald-600/95 to-teal-600/95 shadow-lg border-b border-white/10">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <nav className="flex items-center justify-between h-16">

      {/* Logo */}
      <Link
        to={getDashboardLink()}
        className="text-white text-xl font-semibold tracking-tight hover:opacity-90 transition"
      >
        <span className="hidden sm:inline">Store Rating System Site</span>
        <span className="sm:hidden">SRS</span>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-3">
        {isAuthenticated ? (
          <>
            {/* Role Links */}
            {user?.role === "admin" && (
              <>
                <Link to="/admin/dashboard" className="nav-link"><Settings size={18}/>Dashboard</Link>
                <Link to="/admin/users" className="nav-link"><Users size={18}/>Users</Link>
                <Link to="/admin/stores" className="nav-link"><Store size={18}/>Stores</Link>
              </>
            )}

            {user?.role === "user" && (
              <>
                <Link to="/user/dashboard" className="nav-link"><Settings size={18}/>Dashboard</Link>
                <Link to="/user/stores" className="nav-link"><Store size={18}/>Stores</Link>
                <Link to="/user/profile" className="nav-link"><User size={18}/>Profile</Link>
              </>
            )}

            {user?.role === "store_owner" && (
              <>
                <Link to="/store-owner/dashboard" className="nav-link"><Settings size={18}/>Dashboard</Link>
                <Link to="/store-owner/profile" className="nav-link"><User size={18}/>Profile</Link>
              </>
            )}

            {/* User Info */}
            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-white/20">
              <span className="hidden lg:inline text-white/90 text-sm">
                👋 {user?.name}
              </span>

              <button
                onClick={handleLogout}
                className="flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-xl transition"
              >
                <LogOut size={16}/>
                Logout
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-white/90 hover:text-white transition">
              Login
            </Link>

            <Link
              to="/register"
              className="bg-white text-emerald-600 font-medium px-5 py-2 rounded-xl shadow hover:scale-105 transition"
            >
              Register
            </Link>
          </div>
        )}
      </div>

      {/* Mobile Toggle */}
      <button
        onClick={toggleMobileMenu}
        className="md:hidden text-white hover:opacity-80 transition"
      >
        {isMobileMenuOpen ? <X size={24}/> : <Menu size={24}/>}
      </button>
    </nav>

    {/* Mobile Menu */}
    {isMobileMenuOpen && (
      <div className="md:hidden mt-2 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg">
        <div className="p-4 space-y-2">

          {isAuthenticated ? (
            <>
              <div className="text-white/90 text-sm border-b border-white/20 pb-2">
                Welcome, {user?.name}
              </div>

              {user?.role === "admin" && (
                <>
                  <Link to="/admin/dashboard" className="mobile-nav-link" onClick={closeMobileMenu}><Settings size={16}/>Dashboard</Link>
                  <Link to="/admin/users" className="mobile-nav-link" onClick={closeMobileMenu}><Users size={16}/>Users</Link>
                  <Link to="/admin/stores" className="mobile-nav-link" onClick={closeMobileMenu}><Store size={16}/>Stores</Link>
                </>
              )}

              {user?.role === "user" && (
                <>
                  <Link to="/user/dashboard" className="mobile-nav-link" onClick={closeMobileMenu}><Settings size={16}/>Dashboard</Link>
                  <Link to="/user/stores" className="mobile-nav-link" onClick={closeMobileMenu}><Store size={16}/>Stores</Link>
                  <Link to="/user/profile" className="mobile-nav-link" onClick={closeMobileMenu}><User size={16}/>Profile</Link>
                </>
              )}

              {user?.role === "store_owner" && (
                <>
                  <Link to="/store-owner/dashboard" className="mobile-nav-link" onClick={closeMobileMenu}><Settings size={16}/>Dashboard</Link>
                  <Link to="/store-owner/profile" className="mobile-nav-link" onClick={closeMobileMenu}><User size={16}/>Profile</Link>
                </>
              )}

              <button
                onClick={() => { handleLogout(); closeMobileMenu(); }}
                className="mobile-nav-link w-full"
              >
                <LogOut size={16}/>Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="mobile-nav-link" onClick={closeMobileMenu}>Login</Link>
              <Link
                to="/register"
                className="block text-center bg-white text-emerald-600 font-medium py-2 rounded-xl"
                onClick={closeMobileMenu}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    )}
  </div>

  <style>
    {`
      .nav-link {
        @apply text-white/90 hover:text-white hover:bg-white/10 flex items-center gap-1 px-3 py-2 rounded-xl transition;
      }
      .mobile-nav-link {
        @apply text-white hover:bg-white/20 flex items-center gap-2 px-3 py-2 rounded-xl transition;
      }
    `}
  </style>
</header>
  );
};

export default Header;
