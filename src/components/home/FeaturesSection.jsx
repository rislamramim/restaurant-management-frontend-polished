import React from 'react';
import { FaUtensils, FaUsers, FaShoppingCart } from 'react-icons/fa';

const FeaturesSection = () => {
  const features = [
    {
      icon: FaUtensils,
      title: 'Diverse Cuisine',
      description: 'Explore foods from different cultures and countries. From traditional Bengali dishes to international favorites.',
      bgColor: 'bg-primary'
    },
    {
      icon: FaUsers,
      title: 'Community Driven',
      description: 'Join a community of food enthusiasts. Share your recipes, discover new flavors, and connect with fellow foodies.',
      bgColor: 'bg-secondary'
    },
    {
      icon: FaShoppingCart,
      title: 'Easy Ordering',
      description: 'Simple and secure ordering process. Browse, select, and order your favorite foods with just a few clicks.',
      bgColor: 'bg-accent'
    }
  ];

  return (
    <section className="py-20 bg-base-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose <span className="text-primary">TastyBites?</span>
          </h2>
          <p className="text-xl text-base-content/70 max-w-3xl mx-auto">
            We're not just a food platform - we're a community of food lovers bringing the world's flavors to your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card bg-base-200 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="card-body text-center">
                <div className={`mx-auto w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mb-4`}>
                  <feature.icon className="text-2xl text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-base-content/70">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
