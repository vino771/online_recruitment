import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import AdminSidebar from '../../components/AdminSidebar';
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';

const AdminJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchJobs = () => {
    api.get('/jobs')
      .then(res => {
        setJobs(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/jobs/${id}`);
      setDeleteConfirm(null);
      fetchJobs();
    } catch (err) {
      alert('Failed to delete job');
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-[calc(100vh-64px)]">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Manage Jobs</h1>
          <Link to="/admin/jobs/create" className="bg-blue-600 text-white px-4 py-2 rounded-md font-bold hover:bg-blue-700 flex items-center">
            <FiPlus className="mr-2" /> Create Job
          </Link>
        </div>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">Loading...</div>
          ) : jobs.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No jobs found. Create one.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
                    <th className="p-4 border-b">Title</th>
                    <th className="p-4 border-b">Company</th>
                    <th className="p-4 border-b">Location</th>
                    <th className="p-4 border-b">Type</th>
                    <th className="p-4 border-b">Deadline</th>
                    <th className="p-4 border-b text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map(job => (
                    <tr key={job.id} className="hover:bg-gray-50 transition border-b border-gray-100 last:border-0">
                      <td className="p-4 font-medium text-gray-800">{job.title}</td>
                      <td className="p-4 text-gray-600">{job.company}</td>
                      <td className="p-4 text-gray-600">{job.location}</td>
                      <td className="p-4 text-gray-600">
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{job.employment_type}</span>
                      </td>
                      <td className="p-4 text-gray-600">{new Date(job.deadline).toLocaleDateString()}</td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center space-x-3">
                          <Link to={`/admin/jobs/edit/${job.id}`} className="text-blue-600 hover:text-blue-800" title="Edit">
                            <FiEdit size={18} />
                          </Link>
                          <button onClick={() => setDeleteConfirm(job.id)} className="text-red-500 hover:text-red-700" title="Delete">
                            <FiTrash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal - simple overlay without the Modal component for speed/simplicity, though Modal is available */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full mx-4">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Confirm Deletion</h3>
            <p className="mb-6 text-gray-600">Are you sure you want to delete this job? This action cannot be undone.</p>
            <div className="flex justify-end space-x-4">
              <button onClick={() => setDeleteConfirm(null)} className="px-4 py-2 bg-gray-200 rounded font-medium hover:bg-gray-300">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="px-4 py-2 bg-red-600 text-white rounded font-medium hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminJobs;
