import React from 'react';
import { Link } from 'react-router-dom';
import { FaUtensils, FaStar, FaArrowRight } from 'react-icons/fa';

const HeroSection = ({ stats }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Welcome to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
              TastyBites
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
            Discover delicious foods from around the world. Connect with food lovers, 
            share your culinary creations, and order your favorite meals with just a few clicks!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link 
              to="/all-foods" 
              className="btn btn-primary btn-lg px-8 py-4 text-lg hover:scale-105 transition-transform"
            >
              <FaUtensils className="mr-2" />
              Explore Foods
              <FaArrowRight className="ml-2" />
            </Link>
            
            <Link 
              to="/gallery" 
              className="btn btn-outline btn-secondary btn-lg px-8 py-4 text-lg hover:scale-105 transition-transform"
            >
              <FaStar className="mr-2" />
              View Gallery
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-400">{stats.totalFoods}+</div>
              <div className="text-gray-300">Delicious Foods</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-400">500+</div>
              <div className="text-gray-300">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400">1000+</div>
              <div className="text-gray-300">Orders Delivered</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
