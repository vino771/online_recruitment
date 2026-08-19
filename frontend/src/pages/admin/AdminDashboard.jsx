import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import AdminSidebar from '../../components/AdminSidebar';
import DashboardCard from '../../components/DashboardCard';
import { FiBriefcase, FiFileText, FiUsers, FiClock, FiCheckCircle, FiXCircle } from 'react-icons/fi';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplicants: 0,
    totalApplications: 0,
    pending: 0,
    shortlisted: 0,
    selected: 0,
    rejected: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch stats via multiple calls or a single aggregated call.
    // For this implementation, we will fetch all required lists and calculate since the dataset is small.
    const fetchStats = async () => {
      try {
        const [jobsRes, appsRes, usersRes] = await Promise.all([
          api.get('/jobs'),
          api.get('/applications'),
          api.get('/applicants')
        ]);
        
        const apps = appsRes.data;
        setStats({
          totalJobs: jobsRes.data.length,
          totalApplicants: usersRes.data.length,
          totalApplications: apps.length,
          pending: apps.filter(a => a.status === 'Pending').length,
          shortlisted: apps.filter(a => a.status === 'Shortlisted').length,
          selected: apps.filter(a => a.status === 'Selected').length,
          rejected: apps.filter(a => a.status === 'Rejected').length
        });
      } catch (err) {
        console.error('Failed to load stats');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="flex bg-gray-100 min-h-[calc(100vh-64px)]">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
        
        {loading ? (
          <div className="text-center py-10">Loading...</div>
        ) : (
          <>
            <h2 className="text-xl font-bold text-gray-700 mb-4">Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <DashboardCard title="Total Jobs" count={stats.totalJobs} icon={<FiBriefcase size={24} />} color="bg-blue-600" />
              <DashboardCard title="Total Applicants" count={stats.totalApplicants} icon={<FiUsers size={24} />} color="bg-indigo-600" />
              <DashboardCard title="Total Applications" count={stats.totalApplications} icon={<FiFileText size={24} />} color="bg-purple-600" />
            </div>

            <h2 className="text-xl font-bold text-gray-700 mb-4">Applications Status</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <DashboardCard title="Pending" count={stats.pending} icon={<FiClock size={24} />} color="bg-yellow-500" />
              <DashboardCard title="Shortlisted" count={stats.shortlisted} icon={<FiCheckCircle size={24} />} color="bg-blue-500" />
              <DashboardCard title="Selected" count={stats.selected} icon={<FiCheckCircle size={24} />} color="bg-green-500" />
              <DashboardCard title="Rejected" count={stats.rejected} icon={<FiXCircle size={24} />} color="bg-red-500" />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
