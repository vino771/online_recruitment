import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import StatusBadge from '../../components/StatusBadge';

const ApplicationDetails = () => {
  const { id } = useParams();
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get(`/applications/${id}`)
      .then(res => {
        setApp(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to load application details');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;
  if (!app) return <div className="text-center py-20">Application not found</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <Link to="/applicant/applications" className="text-blue-600 hover:underline mb-6 inline-block">&larr; Back to Applications</Link>
        
        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{app.job_title}</h1>
              <p className="text-lg text-gray-600">{app.job_company}</p>
            </div>
            <StatusBadge status={app.status} />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8 bg-gray-50 p-4 rounded-md">
            <div>
              <span className="block text-sm text-gray-500 font-medium">Applied Date</span>
              <span className="font-semibold">{new Date(app.applied_at).toLocaleDateString()}</span>
            </div>
            <div>
              <span className="block text-sm text-gray-500 font-medium">Last Updated</span>
              <span className="font-semibold">{new Date(app.updated_at).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold border-b pb-2 mb-4">Application Documents</h3>
            <div className="flex items-center mb-4">
              <span className="font-medium w-32">Resume:</span>
              <a href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${app.resume}`} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                View Uploaded Resume
              </a>
            </div>
            {app.cover_letter && (
              <div>
                <span className="font-medium block mb-2">Cover Letter:</span>
                <div className="bg-gray-50 p-4 rounded border text-gray-700 whitespace-pre-line">
                  {app.cover_letter}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetails;
