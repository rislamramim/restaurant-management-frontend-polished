import React from 'react';
import { Link } from 'react-router-dom';

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-secondary">
      <div className="container mx-auto px-4 text-center text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Start Your Food Journey?
        </h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Join thousands of food lovers who have already discovered their new favorite dishes on TastyBites.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register" className="btn btn-secondary btn-lg px-8">
            Join Our Community
          </Link>
          <Link to="/all-foods" className="btn btn-outline btn-lg px-8 text-white border-white hover:bg-white hover:text-primary">
            Browse Foods Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
