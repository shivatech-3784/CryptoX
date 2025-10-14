// pages/Home.jsx
import React from 'react';

const Home = () => {
  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold mb-2">Welcome to CryptoTracker</h1>
      <p className="text-lg text-gray-700">Manage your crypto portfolio with ease.</p>
      <img src="public/Logo.png" alt="Crypto Portfolio" className="mx-auto mt-1 w-56 h-56 rounded-lg shadow-lg" />
    </div>
  );
};

export default Home;
