import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { FiMapPin, FiClock, FiDollarSign, FiBriefcase } from 'react-icons/fi';

const JobDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Application form state
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [resume, setResume] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [applyLoading, setApplyLoading] = useState(false);
  const [applyError, setApplyError] = useState(null);
  const [applySuccess, setApplySuccess] = useState(false);

  useEffect(() => {
    api.get(`/jobs/${id}`)
      .then(res => {
        setJob(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to load job details');
        setLoading(false);
      });
  }, [id]);

  const handleApplyClick = () => {
    if (!user) {
      navigate('/login');
    } else {
      setShowApplyForm(true);
    }
  };

  const submitApplication = async (e) => {
    e.preventDefault();
    setApplyLoading(true);
    setApplyError(null);

    const formData = new FormData();
    formData.append('job_id', id);
    formData.append('resume', resume);
    formData.append('cover_letter', coverLetter);

    try {
      await api.post('/applications', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setApplySuccess(true);
      setShowApplyForm(false);
    } catch (err) {
      setApplyError(err.response?.data?.message || 'Failed to submit application');
    } finally {
      setApplyLoading(false);
    }
  };

  if (loading) return <div className="text-center py-20 text-gray-500">Loading...</div>;
  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;
  if (!job) return <div className="text-center py-20">Job not found</div>;

  const isExpired = new Date(job.deadline) < new Date();

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <Link to="/jobs" className="text-blue-600 hover:underline mb-6 inline-block">&larr; Back to Jobs</Link>
        
        {applySuccess && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-6">
            <strong className="font-bold">Success!</strong>
            <span className="block sm:inline"> Your application has been submitted successfully.</span>
            <Link to="/applicant/applications" className="ml-2 font-bold underline">View Applications</Link>
          </div>
        )}

        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100 mb-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{job.title}</h1>
              <p className="text-xl text-blue-600 font-medium mb-4">{job.company}</p>
            </div>
            
            {!user || user.role === 'applicant' ? (
              <div className="mt-4 md:mt-0">
                {isExpired ? (
                  <button disabled className="bg-gray-300 text-gray-600 px-8 py-3 rounded-md font-bold cursor-not-allowed">
                    Job Expired
                  </button>
                ) : (
                  <button 
                    onClick={handleApplyClick}
                    disabled={showApplyForm || applySuccess}
                    className="bg-blue-600 text-white px-8 py-3 rounded-md font-bold hover:bg-blue-700 transition disabled:opacity-50"
                  >
                    Apply Now
                  </button>
                )}
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-gray-600 bg-gray-50 p-4 rounded-md border">
            <div className="flex items-center">
              <FiMapPin className="mr-2 text-blue-500" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center">
              <FiBriefcase className="mr-2 text-blue-500" />
              <span>{job.employment_type}</span>
            </div>
            <div className="flex items-center">
              <FiDollarSign className="mr-2 text-blue-500" />
              <span>{job.salary || 'Unspecified'}</span>
            </div>
            <div className="flex items-center">
              <FiClock className="mr-2 text-red-500" />
              <span className={isExpired ? 'text-red-500 font-bold' : ''}>
                {new Date(job.deadline).toLocaleDateString()}
              </span>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Job Description</h2>
            <div className="text-gray-700 whitespace-pre-line">{job.description}</div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Requirements</h2>
            <div className="text-gray-700 whitespace-pre-line">{job.requirements}</div>
          </div>
          
          <div className="mt-8 text-sm text-gray-400 text-right">
            Posted: {new Date(job.created_at).toLocaleDateString()}
          </div>
        </div>

        {/* Apply Form */}
        {showApplyForm && !applySuccess && (
          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100" id="apply-form">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Submit Application</h2>
            
            {applyError && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{applyError}</div>}
            
            <form onSubmit={submitApplication}>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Resume (PDF, DOC, DOCX - Max 5MB)</label>
                <input 
                  type="file" 
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setResume(e.target.files[0])}
                  required
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Cover Letter (Optional)</label>
                <textarea 
                  rows="5"
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Tell the employer why you're a good fit..."
                ></textarea>
              </div>
              <div className="flex space-x-4">
                <button 
                  type="submit" 
                  disabled={applyLoading}
                  className="bg-blue-600 text-white px-6 py-2 rounded-md font-bold hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {applyLoading ? 'Submitting...' : 'Submit Application'}
                </button>
                <button 
                  type="button" 
                  onClick={() => setShowApplyForm(false)}
                  className="bg-gray-200 text-gray-800 px-6 py-2 rounded-md font-bold hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetails;
