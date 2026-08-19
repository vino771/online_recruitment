import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';

// Applicant Pages
import ApplicantDashboard from './pages/applicant/ApplicantDashboard';
import ApplicantApplications from './pages/applicant/ApplicantApplications';
import ApplicantProfile from './pages/applicant/ApplicantProfile';
import ApplicationDetails from './pages/applicant/ApplicationDetails';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminJobs from './pages/admin/AdminJobs';
import AdminJobCreate from './pages/admin/AdminJobCreate';
import AdminJobEdit from './pages/admin/AdminJobEdit';
import AdminApplications from './pages/admin/AdminApplications';
import AdminApplicants from './pages/admin/AdminApplicants';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/jobs/:id" element={<JobDetails />} />

              {/* Applicant Routes */}
              <Route element={<ProtectedRoute allowedRoles={['applicant']} />}>
                <Route path="/applicant/dashboard" element={<ApplicantDashboard />} />
                <Route path="/applicant/applications" element={<ApplicantApplications />} />
                <Route path="/applicant/applications/:id" element={<ApplicationDetails />} />
                <Route path="/applicant/profile" element={<ApplicantProfile />} />
              </Route>

              {/* Admin Routes */}
              <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/jobs" element={<AdminJobs />} />
                <Route path="/admin/jobs/create" element={<AdminJobCreate />} />
                <Route path="/admin/jobs/edit/:id" element={<AdminJobEdit />} />
                <Route path="/admin/applications" element={<AdminApplications />} />
                <Route path="/admin/applicants" element={<AdminApplicants />} />
              </Route>
            </Routes>
          </main>
          <footer className="bg-gray-800 text-white py-6 mt-12 text-center">
            <p>&copy; 2026 HireHub Recruitment System. All rights reserved.</p>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
