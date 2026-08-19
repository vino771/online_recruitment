import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import AdminSidebar from '../../components/AdminSidebar';

const AdminJobEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '', company: '', location: '', employment_type: '',
    salary: '', deadline: '', description: '', requirements: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/jobs/${id}`)
      .then(res => {
        const job = res.data;
        job.deadline = new Date(job.deadline).toISOString().split('T')[0];
        setFormData(job);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load job');
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      await api.put(`/jobs/${id}`, formData);
      navigate('/admin/jobs');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update job');
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="flex bg-gray-100 min-h-[calc(100vh-64px)]">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center mb-6">
            <Link to="/admin/jobs" className="text-blue-600 hover:underline mr-4">&larr; Back</Link>
            <h1 className="text-3xl font-bold text-gray-800">Edit Job</h1>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-md">
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
            
            <form onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Job Title</label>
                  <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full px-4 py-2 border rounded-md" />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Company Name</label>
                  <input type="text" name="company" value={formData.company} onChange={handleChange} required className="w-full px-4 py-2 border rounded-md" />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Location</label>
                  <input type="text" name="location" value={formData.location} onChange={handleChange} required className="w-full px-4 py-2 border rounded-md" />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Employment Type</label>
                  <select name="employment_type" value={formData.employment_type} onChange={handleChange} className="w-full px-4 py-2 border rounded-md">
                    <option value="Full Time">Full Time</option>
                    <option value="Part Time">Part Time</option>
                    <option value="Internship">Internship</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Salary (e.g. $80k - $100k)</label>
                  <input type="text" name="salary" value={formData.salary || ''} onChange={handleChange} className="w-full px-4 py-2 border rounded-md" />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Deadline Date</label>
                  <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} required className="w-full px-4 py-2 border rounded-md" />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Job Description</label>
                <textarea name="description" value={formData.description} onChange={handleChange} rows="5" required className="w-full px-4 py-2 border rounded-md"></textarea>
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Requirements</label>
                <textarea name="requirements" value={formData.requirements} onChange={handleChange} rows="5" required className="w-full px-4 py-2 border rounded-md"></textarea>
              </div>

              <button type="submit" disabled={saving} className="bg-blue-600 text-white px-8 py-3 rounded-md font-bold hover:bg-blue-700 transition w-full disabled:opacity-50">
                {saving ? 'Saving...' : 'Update Job'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminJobEdit;
