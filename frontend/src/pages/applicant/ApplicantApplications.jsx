import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import StatusBadge from '../../components/StatusBadge';

const ApplicantApplications = () => {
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

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">My Applications</h1>
        
        <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
          {applications.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              You haven't applied to any jobs yet. <br/><br/>
              <Link to="/jobs" className="bg-blue-600 text-white px-6 py-2 rounded font-bold hover:bg-blue-700">Browse Jobs</Link>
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
                  {applications.map(app => (
                    <tr key={app.id} className="hover:bg-gray-50 transition border-b border-gray-100">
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

export default ApplicantApplications;
