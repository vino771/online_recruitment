import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import AdminSidebar from '../../components/AdminSidebar';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [filteredApps, setFilteredApps] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const [selectedApp, setSelectedApp] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [updating, setUpdating] = useState(false);

  const fetchApplications = () => {
    api.get('/applications')
      .then(res => {
        setApplications(res.data);
        setFilteredApps(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  useEffect(() => {
    let result = applications;
    if (searchTerm) {
      result = result.filter(a => 
        a.applicant_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        a.job_title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (statusFilter) {
      result = result.filter(a => a.status === statusFilter);
    }
    setFilteredApps(result);
  }, [searchTerm, statusFilter, applications]);

  const handleStatusChange = async (appId, newStatus) => {
    setUpdating(true);
    try {
      await api.put(`/applications/${appId}/status`, { status: newStatus });
      fetchApplications();
      if (selectedApp && selectedApp.id === appId) {
        setSelectedApp({ ...selectedApp, status: newStatus });
      }
    } catch (err) {
      alert('Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  const openDetails = (app) => {
    setSelectedApp(app);
    setIsModalOpen(true);
  };

  return (
    <div className="flex bg-gray-100 min-h-[calc(100vh-64px)]">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Manage Applications</h1>
        
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-col md:flex-row gap-4 border border-gray-100">
          <input 
            type="text" 
            placeholder="Search applicant or job..." 
            className="px-4 py-2 border rounded flex-1"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select 
            className="px-4 py-2 border rounded"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">Loading...</div>
          ) : filteredApps.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No applications found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
                    <th className="p-4 border-b">Applicant</th>
                    <th className="p-4 border-b">Job</th>
                    <th className="p-4 border-b">Applied Date</th>
                    <th className="p-4 border-b">Status</th>
                    <th className="p-4 border-b text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApps.map(app => (
                    <tr key={app.id} className="hover:bg-gray-50 transition border-b border-gray-100">
                      <td className="p-4">
                        <div className="font-medium text-gray-800">{app.applicant_name}</div>
                        <div className="text-xs text-gray-500">{app.applicant_email}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium text-gray-800">{app.job_title}</div>
                        <div className="text-xs text-gray-500">{app.job_company}</div>
                      </td>
                      <td className="p-4 text-gray-600">{new Date(app.applied_at).toLocaleDateString()}</td>
                      <td className="p-4"><StatusBadge status={app.status} /></td>
                      <td className="p-4 text-center">
                        <button 
                          onClick={() => openDetails(app)}
                          className="text-blue-600 hover:underline font-medium text-sm"
                        >
                          View & Update
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Application Details">
        {selectedApp && (
          <div>
            <div className="mb-4">
              <h4 className="font-bold text-gray-700">Applicant</h4>
              <p>{selectedApp.applicant_name} ({selectedApp.applicant_email})</p>
            </div>
            <div className="mb-4">
              <h4 className="font-bold text-gray-700">Job</h4>
              <p>{selectedApp.job_title} at {selectedApp.job_company}</p>
            </div>
            <div className="mb-4">
              <h4 className="font-bold text-gray-700">Documents</h4>
              <a 
                href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${selectedApp.resume}`} 
                target="_blank" 
                rel="noreferrer" 
                className="text-blue-600 hover:underline flex items-center"
              >
                View Resume
              </a>
              {selectedApp.cover_letter && (
                <div className="mt-2 text-sm bg-gray-50 p-2 rounded max-h-32 overflow-y-auto whitespace-pre-wrap">
                  <span className="font-semibold block mb-1">Cover Letter:</span>
                  {selectedApp.cover_letter}
                </div>
              )}
            </div>
            
            <div className="mt-6 border-t pt-4">
              <h4 className="font-bold text-gray-700 mb-2">Update Status</h4>
              <div className="flex space-x-2">
                <select 
                  className="px-3 py-2 border rounded flex-1"
                  value={selectedApp.status}
                  onChange={(e) => handleStatusChange(selectedApp.id, e.target.value)}
                  disabled={updating}
                >
                  <option value="Pending">Pending</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminApplications;
