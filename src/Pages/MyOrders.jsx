import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaTrash, FaEye, FaCalendarAlt, FaUser, FaReceipt } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const MyOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  // Fetch user's orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('serverToken');
        
        const response = await axios.get('https://restaurant-management-server-tan.vercel.app/orders/my-orders', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.data.success) {
          setOrders(response.data.data);
        }
      } catch (error) {
        console.error('Failed to fetch orders:', error);
        toast.error('Failed to load your orders');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user]);

  // Delete order
  const handleDeleteOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to delete this order?')) {
      return;
    }

    try {
      setDeleting(orderId);
      const token = localStorage.getItem('serverToken');
      
      const response = await axios.delete(`https://restaurant-management-server-tan.vercel.app/orders/${orderId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.data.success) {
        setOrders(orders.filter(order => order._id !== orderId));
        toast.success('Order deleted successfully');
      }
    } catch (error) {
      console.error('Failed to delete order:', error);
      const message = error.response?.data?.message || 'Failed to delete order';
      toast.error(message);
    } finally {
      setDeleting(null);
    }
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-base-100">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <span className="loading loading-spinner loading-lg text-primary"></span>
            <p className="mt-4 text-lg">Loading your orders...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
            <FaShoppingCart />
            My Orders
          </h1>
          <p className="text-lg text-base-content/70">
            Track and manage your food orders
          </p>
        </div>

        {/* Orders List */}
        {orders.length > 0 ? (
          <div className="space-y-6">
            {/* Orders Summary */}
            <div className="stats shadow w-full">
              <div className="stat">
                <div className="stat-figure text-primary">
                  <FaReceipt className="text-3xl" />
                </div>
                <div className="stat-title">Total Orders</div>
                <div className="stat-value text-primary">{orders.length}</div>
                <div className="stat-desc">All time purchases</div>
              </div>
              
              <div className="stat">
                <div className="stat-figure text-secondary">
                  <FaShoppingCart className="text-3xl" />
                </div>
                <div className="stat-title">Total Spent</div>
                <div className="stat-value text-secondary">
                  ৳{orders.reduce((total, order) => total + order.totalPrice, 0)}
                </div>
                <div className="stat-desc">Across all orders</div>
              </div>

              <div className="stat">
                <div className="stat-figure text-accent">
                  <FaCalendarAlt className="text-3xl" />
                </div>
                <div className="stat-title">Recent Order</div>
                <div className="stat-value text-accent text-sm">
                  {orders.length > 0 ? formatDate(orders[0].buyingDate).split(',')[0] : 'N/A'}
                </div>
                <div className="stat-desc">Latest purchase</div>
              </div>
            </div>

            {/* Orders Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {orders.map((order) => (
                <div key={order._id} className="card bg-base-200 shadow-lg hover:shadow-xl transition-all duration-300">
                  {/* Order Image */}
                  <figure className="h-48 relative overflow-hidden">
                    <img
                      src={order.foodImage}
                      alt={order.foodName}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x200?text=Food+Image';
                      }}
                    />
                    {/* Order Status Badge */}
                    <div className="absolute top-2 right-2">
                      <span className="badge badge-success badge-sm">
                        Completed
                      </span>
                    </div>
                  </figure>

                  {/* Order Details */}
                  <div className="card-body p-4">
                    {/* Food Name */}
                    <h3 className="card-title text-lg font-bold line-clamp-1">
                      {order.foodName}
                    </h3>

                    {/* Order Information */}
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-base-content/60">Quantity:</span>
                        <span className="font-medium">{order.quantity} pieces</span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-base-content/60">Unit Price:</span>
                        <span className="font-medium">৳{order.price}</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-sm text-base-content/60">Total Price:</span>
                        <span className="font-bold text-primary text-lg">
                          ৳{order.totalPrice}
                        </span>
                      </div>
                    </div>

                    {/* Purchase Date */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 text-sm text-base-content/70">
                        <FaCalendarAlt className="text-primary" />
                        <span>Ordered on {formatDate(order.buyingDate)}</span>
                      </div>
                    </div>

                    {/* Seller Information */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <FaUser className="text-primary" />
                        <div>
                          <span className="text-base-content/60">Seller: </span>
                          <span className="font-medium">{order.seller?.name}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="card-actions justify-between">
                      <Link
                        to={`/food/${order.foodId}`}
                        className="btn btn-outline btn-primary btn-sm flex-1 mr-2"
                      >
                        <FaEye className="mr-1" />
                        View Food
                      </Link>
                      
                      <button
                        onClick={() => handleDeleteOrder(order._id)}
                        disabled={deleting === order._id}
                        className="btn btn-error btn-outline btn-sm flex-1"
                      >
                        {deleting === order._id ? (
                          <span className="loading loading-spinner loading-xs"></span>
                        ) : (
                          <>
                            <FaTrash className="mr-1" />
                            Delete
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          // No Orders Found
          <div className="text-center py-12">
            <div className="text-6xl mb-6">🛒</div>
            <h3 className="text-2xl font-bold mb-4">No Orders Yet</h3>
            <p className="text-base-content/70 mb-6 max-w-md mx-auto">
              You haven't placed any orders yet. Start exploring our delicious foods and place your first order!
            </p>
            <div className="space-y-4">
              <Link to="/all-foods" className="btn btn-primary btn-lg">
                <FaShoppingCart className="mr-2" />
                Browse Foods
              </Link>
              <div className="text-sm text-base-content/50">
                <p>Discover amazing foods from talented chefs</p>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        {orders.length > 0 && (
          <div className="text-center mt-12">
            <div className="space-x-4">
              <Link to="/all-foods" className="btn btn-primary">
                <FaShoppingCart className="mr-2" />
                Order More Food
              </Link>
              <Link to="/add-food" className="btn btn-secondary">
                Add Your Food
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
