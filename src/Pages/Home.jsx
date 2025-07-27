import React from 'react';
const Home = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="hero min-h-96 bg-gradient-to-r from-primary to-accent rounded-lg text-white">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="mb-5 text-5xl font-bold">Welcome to TastyBites</h1>
            <p className="mb-5">
              Discover delicious foods from around the world. Order your favorite meals with just a few clicks!
            </p>
            <button className="btn btn-secondary">Explore Foods</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
