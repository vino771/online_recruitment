import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Jobs', path: '/jobs' },
  ];

  if (!user) {
    navLinks.push(
      { name: 'Login', path: '/login' },
      { name: 'Register', path: '/register' }
    );
  } else if (user.role === 'applicant') {
    navLinks.push(
      { name: 'Dashboard', path: '/applicant/dashboard' },
      { name: 'Applications', path: '/applicant/applications' },
      { name: 'Profile', path: '/applicant/profile' }
    );
  } else if (user.role === 'admin') {
    navLinks.push(
      { name: 'Dashboard', path: '/admin/dashboard' },
      { name: 'Jobs Admin', path: '/admin/jobs' },
      { name: 'Applications', path: '/admin/applications' },
      { name: 'Applicants', path: '/admin/applicants' }
    );
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600">HireHub</Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map(link => (
              <Link key={link.name} to={link.path} className="text-gray-700 hover:text-blue-600 font-medium">
                {link.name}
              </Link>
            ))}
            {user && (
              <button onClick={handleLogout} className="text-white bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-700 transition">
                Logout
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-blue-600">
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map(link => (
              <Link key={link.name} to={link.path} onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">
                {link.name}
              </Link>
            ))}
            {user && (
              <button onClick={() => { handleLogout(); setIsOpen(false); }} className="w-full text-left block px-3 py-2 text-base font-medium text-white bg-blue-600 hover:bg-blue-700">
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
