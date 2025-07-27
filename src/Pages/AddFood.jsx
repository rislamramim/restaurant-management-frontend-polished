import React from 'react';
import { useAuth } from '../context/AuthContext';

const AddFood = () => {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-base-content mb-2">Add Food</h1>
          <p className="text-base-content/60">
            Add a new food item to your collection.
          </p>
        </div>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body text-center">
            <h2 className="card-title justify-center">➕ Add Food</h2>
            <p>This is a protected page. Only logged-in users can add foods.</p>
            <p className="text-sm text-base-content/60 mt-4">
              User: {user?.email}
            </p>
            <div className="card-actions justify-center mt-6">
              <button className="btn btn-primary">Create Food Form</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddFood;
