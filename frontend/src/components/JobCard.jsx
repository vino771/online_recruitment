import React from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiClock, FiDollarSign } from 'react-icons/fi';

const JobCard = ({ job }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{job.title}</h3>
          <p className="text-blue-600 font-medium">{job.company}</p>
        </div>
        <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-semibold">
          {job.employment_type}
        </span>
      </div>
      
      <div className="space-y-2 mb-6 text-gray-600 text-sm">
        <div className="flex items-center">
          <FiMapPin className="mr-2" />
          {job.location}
        </div>
        <div className="flex items-center">
          <FiDollarSign className="mr-2" />
          {job.salary || 'Not specified'}
        </div>
        <div className="flex items-center text-red-500">
          <FiClock className="mr-2" />
          Deadline: {new Date(job.deadline).toLocaleDateString()}
        </div>
      </div>
      
      <Link 
        to={`/jobs/${job.id}`}
        className="block text-center w-full bg-blue-50 text-blue-600 py-2 rounded-md hover:bg-blue-600 hover:text-white transition font-medium"
      >
        View Details
      </Link>
    </div>
  );
};

export default JobCard;
