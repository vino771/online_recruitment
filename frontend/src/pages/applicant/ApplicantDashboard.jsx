import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import DashboardCard from '../../components/DashboardCard';
import StatusBadge from '../../components/StatusBadge';
import { FiBriefcase, FiClock, FiCheckCircle, FiXCircle } from 'react-icons/fi';

const ApplicantDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/applications/my')
      .then(res => {
        setApplications(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center py-20">Loading...</div>;

  const counts = {
    total: applications.length,
    pending: applications.filter(a => a.status === 'Pending').length,
    shortlisted: applications.filter(a => a.status === 'Shortlisted').length,
    selected: applications.filter(a => a.status === 'Selected').length,
    rejected: applications.filter(a => a.status === 'Rejected').length,
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Applicant Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <DashboardCard title="Total" count={counts.total} icon={<FiBriefcase size={24} />} color="bg-blue-500" />
          <DashboardCard title="Pending" count={counts.pending} icon={<FiClock size={24} />} color="bg-yellow-500" />
          <DashboardCard title="Shortlisted" count={counts.shortlisted} icon={<FiCheckCircle size={24} />} color="bg-purple-500" />
          <DashboardCard title="Selected" count={counts.selected} icon={<FiCheckCircle size={24} />} color="bg-green-500" />
          <DashboardCard title="Rejected" count={counts.rejected} icon={<FiXCircle size={24} />} color="bg-red-500" />
        </div>

        <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
          <div className="flex justify-between items-center p-6 border-b">
            <h2 className="text-xl font-bold text-gray-800">Recent Applications</h2>
            <Link to="/applicant/applications" className="text-blue-600 hover:underline text-sm font-medium">View All</Link>
          </div>
          
          {applications.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              You haven't applied to any jobs yet. <Link to="/jobs" className="text-blue-600 underline">Browse jobs</Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
                    <th className="p-4 border-b">Job Title</th>
                    <th className="p-4 border-b">Company</th>
                    <th className="p-4 border-b">Applied Date</th>
                    <th className="p-4 border-b">Status</th>
                    <th className="p-4 border-b">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.slice(0, 5).map(app => (
                    <tr key={app.id} className="hover:bg-gray-50 transition border-b border-gray-100 last:border-0">
                      <td className="p-4 font-medium text-gray-800">{app.job_title}</td>
                      <td className="p-4 text-gray-600">{app.job_company}</td>
                      <td className="p-4 text-gray-600">{new Date(app.applied_at).toLocaleDateString()}</td>
                      <td className="p-4"><StatusBadge status={app.status} /></td>
                      <td className="p-4">
                        <Link to={`/applicant/applications/${app.id}`} className="text-blue-600 hover:underline font-medium">
                          Details
                        </Link>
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

export default ApplicantDashboard;
