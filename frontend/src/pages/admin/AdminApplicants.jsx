import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import AdminSidebar from '../../components/AdminSidebar';

const AdminApplicants = () => {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/applicants')
      .then(res => {
        setApplicants(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex bg-gray-100 min-h-[calc(100vh-64px)]">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Registered Applicants</h1>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">Loading...</div>
          ) : applicants.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No applicants found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
                    <th className="p-4 border-b">Name</th>
                    <th className="p-4 border-b">Email</th>
                    <th className="p-4 border-b">Phone</th>
                    <th className="p-4 border-b">Registered On</th>
                    <th className="p-4 border-b">Total Applications</th>
                  </tr>
                </thead>
                <tbody>
                  {applicants.map(user => (
                    <tr key={user.id} className="hover:bg-gray-50 transition border-b border-gray-100">
                      <td className="p-4 font-medium text-gray-800">{user.name}</td>
                      <td className="p-4 text-gray-600">{user.email}</td>
                      <td className="p-4 text-gray-600">{user.phone || 'N/A'}</td>
                      <td className="p-4 text-gray-600">{new Date(user.created_at).toLocaleDateString()}</td>
                      <td className="p-4 text-gray-800 font-semibold">
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs">
                          {user.applications_count}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminApplicants;
