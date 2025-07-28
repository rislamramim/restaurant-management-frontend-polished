import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHome, FaArrowLeft, FaUtensils, FaSearch } from 'react-icons/fa';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-base-100 flex items-center justify-center">
      <div className="text-center px-4">
        {/* 404 Animation */}
        <div className="mb-8">
          <div className="text-9xl font-bold text-primary opacity-80 mb-4">404</div>
          <div className="text-6xl mb-4">🍽️</div>
        </div>

        {/* Error Message */}
        <div className="max-w-md mx-auto mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4">
            Oops! Page Not Found
          </h1>
          <p className="text-lg text-base-content/70 mb-6">
            The page you're looking for seems to have gone missing, just like a perfectly cooked dish that disappeared too quickly!
          </p>
          <p className="text-base-content/60">
            Don't worry, our kitchen is still serving delicious content on other pages.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Link to="/" className="btn btn-primary btn-lg">
            <FaHome className="mr-2" />
            Go Home
          </Link>
          
          <button 
            onClick={() => navigate(-1)}
            className="btn btn-outline btn-lg"
          >
            <FaArrowLeft className="mr-2" />
            Go Back
          </button>
          
          <Link to="/all-foods" className="btn btn-secondary btn-lg">
            <FaUtensils className="mr-2" />
            Browse Foods
          </Link>
        </div>

        {/* Quick Links */}
        <div className="border-t border-base-300 pt-8">
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/all-foods" className="link link-primary">
              All Foods
            </Link>
            <Link to="/gallery" className="link link-primary">
              Gallery
            </Link>
            <Link to="/add-food" className="link link-primary">
              Add Food
            </Link>
            <Link to="/my-foods" className="link link-primary">
              My Foods
            </Link>
            <Link to="/my-orders" className="link link-primary">
              My Orders
            </Link>
          </div>
        </div>

        {/* Fun Message */}
        <div className="mt-8 p-4 bg-base-200 rounded-lg max-w-md mx-auto">
          <p className="text-sm text-base-content/60">
            💡 <strong>Pro Tip:</strong> While you're here, why not check out our amazing food gallery or browse our delicious menu?
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
