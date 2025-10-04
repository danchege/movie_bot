import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-purple-900 to-indigo-900 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-white text-2xl font-bold">
              🎬 MovieBot
            </h1>
          </div>
          
          <div className="hidden md:flex space-x-6">
            <a href="#new" className="text-gray-200 hover:text-white transition duration-200">
              New Movies
            </a>
            <a href="#recommendations" className="text-gray-200 hover:text-white transition duration-200">
              Recommendations
            </a>
            <a href="#upcoming" className="text-gray-200 hover:text-white transition duration-200">
              Coming Soon
            </a>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="text-gray-200 hover:text-white transition duration-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
