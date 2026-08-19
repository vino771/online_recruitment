import React, { useState, useEffect } from 'react';
import api from '../services/api';
import JobCard from '../components/JobCard';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    employment_type: ''
  });

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      if (filters.search) queryParams.append('search', filters.search);
      if (filters.location) queryParams.append('location', filters.location);
      if (filters.employment_type) queryParams.append('employment_type', filters.employment_type);

      const res = await api.get(`/jobs?${queryParams.toString()}`);
      setJobs(res.data);
      setError(null);
    } catch (err) {
      setError('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []); // Initial load

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  const clearFilters = () => {
    setFilters({ search: '', location: '', employment_type: '' });
    // fetchJobs needs to run with clear filters. Easiest way is to pass them directly or useEffect
    // Since state update is async, we'll just fetch directly with empty queries
    api.get('/jobs')
      .then(res => setJobs(res.data))
      .catch(() => setError('Failed to load jobs'));
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Browse Jobs</h1>
        
        {/* Filters */}
        <form onSubmit={applyFilters} className="bg-white p-6 rounded-lg shadow-md mb-8 grid md:grid-cols-4 gap-4">
          <input 
            type="text" 
            name="search"
            value={filters.search}
            onChange={handleFilterChange}
            placeholder="Job title or company" 
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input 
            type="text" 
            name="location"
            value={filters.location}
            onChange={handleFilterChange}
            placeholder="Location" 
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select 
            name="employment_type"
            value={filters.employment_type}
            onChange={handleFilterChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">All Types</option>
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </select>
          <div className="flex space-x-2">
            <button type="submit" className="w-full bg-blue-600 text-white font-medium py-2 rounded-md hover:bg-blue-700 transition">Search</button>
            <button type="button" onClick={clearFilters} className="w-full bg-gray-200 text-gray-800 font-medium py-2 rounded-md hover:bg-gray-300 transition">Clear</button>
          </div>
        </form>

        {/* Jobs List */}
        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading jobs...</div>
        ) : error ? (
          <div className="text-center py-12 text-red-500">{error}</div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-12 text-gray-500 bg-white rounded-lg shadow-sm border border-gray-100">
            No jobs found matching your criteria.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;
