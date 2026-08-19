import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiBriefcase, FiFileText, FiUsers } from 'react-icons/fi';

const AdminSidebar = () => {
  const location = useLocation();
  
  const links = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <FiHome /> },
    { name: 'Jobs', path: '/admin/jobs', icon: <FiBriefcase /> },
    { name: 'Applications', path: '/admin/applications', icon: <FiFileText /> },
    { name: 'Applicants', path: '/admin/applicants', icon: <FiUsers /> },
  ];

  return (
    <div className="w-64 bg-gray-800 min-h-screen text-white hidden md:block">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-blue-400">Admin Panel</h2>
      </div>
      <nav className="mt-6">
        {links.map(link => (
          <Link
            key={link.name}
            to={link.path}
            className={`flex items-center px-6 py-4 hover:bg-gray-700 transition ${location.pathname.startsWith(link.path) ? 'bg-gray-700 border-l-4 border-blue-500' : ''}`}
          >
            <span className="mr-3">{link.icon}</span>
            {link.name}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default AdminSidebar;
