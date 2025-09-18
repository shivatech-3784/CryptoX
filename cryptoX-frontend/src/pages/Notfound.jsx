// pages/Notfound.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="p-10 text-center">
      <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
      <p className="mb-6 text-gray-600">The page you're looking for does not exist.</p>
      <Link to="/" className="text-blue-600 underline">Go to Home</Link>
    </div>
  );
};

export default NotFound;
