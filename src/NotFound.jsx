// src/NotFound.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-cream-50 flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 mx-auto rounded-2xl bg-teal-50 flex items-center justify-center text-5xl text-teal-600">
          <i className="bi bi-signpost-split"></i>
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold text-navy-900">Page Not Found</h1>
        <div className="w-16 h-1 bg-teal-500 mx-auto my-4 rounded-full"></div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">404</h2>
        <p className="text-gray-500 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-200 transition text-sm"
          >
            Go Back
          </button>
          <button
            onClick={() => navigate('/')}
            className="px-5 py-2 rounded-lg bg-teal-600 text-white hover:bg-teal-700 transition text-sm font-semibold"
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
