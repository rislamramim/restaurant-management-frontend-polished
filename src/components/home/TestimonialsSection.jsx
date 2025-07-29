import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Sarah Ahmed',
      role: 'Food Enthusiast',
      text: 'Amazing platform! I discovered so many delicious local foods that I never knew existed. The ordering process is super smooth.',
      avatar: 'Sarah+Ahmed'
    },
    {
      name: 'Karim Rahman',
      role: 'Home Chef',
      text: 'As a home cook, this platform helped me share my recipes with a wider audience. Great community support!',
      avatar: 'Karim+Rahman'
    },
    {
      name: 'Fatima Khan',
      role: 'Regular Customer',
      text: 'Best food discovery platform in Bangladesh! Quality foods, fair prices, and excellent service.',
      avatar: 'Fatima+Khan'
    }
  ];

  return (
    <section className="py-20 bg-base-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Our <span className="text-accent">Customers Say</span>
          </h2>
          <p className="text-xl text-base-content/70">
            Real reviews from our satisfied food lovers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card bg-base-200 shadow-xl">
              <div className="card-body">
                <FaQuoteLeft className="text-3xl text-primary mb-4" />
                <p className="text-base-content/80 mb-6">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="avatar">
                    <div className="w-12 rounded-full">
                      <img 
                        src={`https://ui-avatars.com/api/?name=${testimonial.avatar}&background=FF6B35&color=fff`} 
                        alt={testimonial.name} 
                      />
                    </div>
                  </div>
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-sm text-base-content/60">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
