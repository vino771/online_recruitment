import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Find Your Dream Job Today</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">Discover opportunities that match your skills and aspirations.</p>
          <div className="flex justify-center space-x-4">
            <Link to="/jobs" className="bg-white text-blue-600 px-8 py-3 rounded-md font-bold hover:bg-gray-100 transition">
              Browse Jobs
            </Link>
            <Link to="/register" className="bg-transparent border-2 border-white px-8 py-3 rounded-md font-bold hover:bg-white hover:text-blue-600 transition">
              Sign Up
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 font-bold text-xl">1</div>
            <h3 className="text-xl font-semibold mb-2">Create an Account</h3>
            <p className="text-gray-600">Register in minutes and build your professional profile.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 font-bold text-xl">2</div>
            <h3 className="text-xl font-semibold mb-2">Find a Job</h3>
            <p className="text-gray-600">Search through our curated list of top-tier opportunities.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 font-bold text-xl">3</div>
            <h3 className="text-xl font-semibold mb-2">Apply & Track</h3>
            <p className="text-gray-600">Submit your application and track its status in real-time.</p>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="bg-gray-100 py-16 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Why Choose HireHub?</h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span className="text-gray-700">Access to premium roles across top companies globally.</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span className="text-gray-700">Transparent application tracking system.</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span className="text-gray-700">Simple, single-click applications after setup.</span>
              </li>
            </ul>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold mb-4">For Employers</h3>
            <p className="text-gray-600 mb-6">Looking to hire top talent? Our platform streamlines the recruitment process, allowing you to manage jobs and track applications efficiently.</p>
            <Link to="/login" className="text-blue-600 font-medium hover:underline">Login as Admin &rarr;</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
