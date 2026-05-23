import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-b from-gray-50 to-white px-4 py-20">
      <div className="text-center max-w-lg" data-aos="fade-up">
        {/* Large 404 */}
        <h1 className="text-[120px] md:text-[160px] font-Poppins font-extrabold leading-none bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-800 bg-clip-text text-transparent select-none">
          404
        </h1>

        {/* Decorative line */}
        <div className="flex items-center justify-center gap-3 my-4">
          <div className="w-12 h-0.5 bg-emerald-300 rounded-full"></div>
          <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
          <div className="w-12 h-0.5 bg-emerald-300 rounded-full"></div>
        </div>

        {/* Heading */}
        <h2 className="font-Poppins text-2xl md:text-3xl font-bold text-gray-800 mb-4">
          Page Not Found
        </h2>

        {/* Message */}
        <p className="font-Inter text-gray-500 text-base md:text-lg leading-relaxed mb-8 max-w-md mx-auto">
          Oops! The page you are looking for doesn't exist or has been moved.
          Don't worry — let's get you back on track to making a difference.
        </p>

        {/* Go Home Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-Poppins font-semibold px-8 py-3.5 rounded-xl hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 shadow-lg shadow-emerald-200 hover:shadow-xl hover:-translate-y-0.5"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z"
            />
          </svg>
          Go Home
        </Link>

        {/* Helpful Links */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm font-Inter">
          <Link
            to="/about"
            className="text-emerald-600 hover:text-emerald-800 hover:underline transition-colors"
          >
            About Us
          </Link>
          <span className="text-gray-300">•</span>
          <Link
            to="/gallery"
            className="text-emerald-600 hover:text-emerald-800 hover:underline transition-colors"
          >
            Gallery
          </Link>
          <span className="text-gray-300">•</span>
          <Link
            to="/contact"
            className="text-emerald-600 hover:text-emerald-800 hover:underline transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
