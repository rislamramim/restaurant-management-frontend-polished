import React from 'react';
import { useAuth } from '../context/AuthContext';

const MyOrders = () => {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-base-content mb-2">My Orders</h1>
          <p className="text-base-content/60">
            View all your food orders and purchase history.
          </p>
        </div>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body text-center">
            <h2 className="card-title justify-center">🛒 My Orders</h2>
            <p>This is a protected page. Only logged-in users can see their orders.</p>
            <p className="text-sm text-base-content/60 mt-4">
              User: {user?.email}
            </p>
            <div className="card-actions justify-center mt-6">
              <button className="btn btn-primary">View Order History</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
