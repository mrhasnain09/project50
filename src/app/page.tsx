"use client";

import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200">
      {/* Triangle Container */}
      <div className="relative w-0 h-0 border-l-[250px] border-r-[250px] border-b-[400px] border-l-transparent border-r-transparent border-b-white shadow-xl flex items-center justify-center">
        {/* Content inside triangle */}
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 text-center w-60">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Welcome to My Triangle Page
          </h1>
          <p className="text-gray-600 mb-6">
            This is a simple homepage designed inside a triangle structure.
          </p>
          <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
