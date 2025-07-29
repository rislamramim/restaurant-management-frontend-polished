import React from 'react';
import { FaUtensils, FaShoppingCart, FaClock, FaUser } from 'react-icons/fa';

const RecentActivity = ({ recentActivity }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Recent Foods */}
      <div className="card bg-base-200 shadow-lg">
        <div className="card-body">
          <h2 className="card-title flex items-center gap-2">
            <FaUtensils className="text-secondary" />
            Recent Foods Added
          </h2>
          
          {recentActivity.recentFoods && recentActivity.recentFoods.length > 0 ? (
            <div className="space-y-3">
              {recentActivity.recentFoods.slice(0, 5).map((food, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-base-100 rounded-lg hover:bg-base-300 transition-colors">
                  <div className="avatar">
                    <div className="w-12 h-12 rounded-lg">
                      <img 
                        src={food.image} 
                        alt={food.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/48x48?text=Food';
                        }}
                      />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-sm">{food.name}</p>
                        <p className="text-xs text-base-content/60 flex items-center gap-1">
                          <FaUser className="w-3 h-3" />
                          by {food.addedBy?.name}
                        </p>
                        <p className="text-xs text-base-content/50 flex items-center gap-1">
                          <FaClock className="w-3 h-3" />
                          {formatDate(food.createdAt)}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-primary">৳{food.price}</span>
                        <p className="text-xs text-base-content/60">{food.category}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-base-content/60">
              <FaUtensils className="text-4xl mx-auto mb-2 opacity-50" />
              <p>No recent foods found</p>
            </div>
          )}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="card bg-base-200 shadow-lg">
        <div className="card-body">
          <h2 className="card-title flex items-center gap-2">
            <FaShoppingCart className="text-accent" />
            Recent Orders
          </h2>
          
          {recentActivity.recentOrders && recentActivity.recentOrders.length > 0 ? (
            <div className="space-y-3">
              {recentActivity.recentOrders.slice(0, 5).map((order, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-base-100 rounded-lg hover:bg-base-300 transition-colors">
                  <div className="avatar">
                    <div className="w-12 h-12 rounded-lg">
                      <img 
                        src={order.foodImage} 
                        alt={order.foodName}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/48x48?text=Order';
                        }}
                      />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-sm">{order.foodName}</p>
                        <p className="text-xs text-base-content/60 flex items-center gap-1">
                          <FaUser className="w-3 h-3" />
                          by {order.buyer?.name}
                        </p>
                        <p className="text-xs text-base-content/50 flex items-center gap-1">
                          <FaClock className="w-3 h-3" />
                          {formatDate(order.createdAt)}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-success">৳{order.totalPrice}</span>
                        <p className="text-xs text-base-content/60">Qty: {order.quantity}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-base-content/60">
              <FaShoppingCart className="text-4xl mx-auto mb-2 opacity-50" />
              <p>No recent orders found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;
