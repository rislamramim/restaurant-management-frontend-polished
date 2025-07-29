import React, { useState, useEffect } from 'react';
import { FaShoppingCart, FaTrash, FaSearch, FaCalendarAlt, FaUser, FaUtensils } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('serverToken');
      
      const response = await axios.get('https://restaurant-management-server-tan.vercel.app/admin/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data.success) {
        setOrders(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const deleteOrder = async (orderId) => {
    if (!confirm('Are you sure you want to delete this order?')) return;
    
    try {
      const token = localStorage.getItem('serverToken');
      
      const response = await axios.delete(
        `https://restaurant-management-server-tan.vercel.app/orders/${orderId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        toast.success('Order deleted successfully');
        fetchOrders(); // Refresh list
      }
    } catch (error) {
      console.error('Failed to delete order:', error);
      toast.error('Failed to delete order');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Filter orders
  const filteredOrders = orders.filter(order =>
    order.foodName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.buyer?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.seller?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate statistics
  const totalRevenue = filteredOrders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);
  const totalQuantity = filteredOrders.reduce((sum, order) => sum + (order.quantity || 0), 0);

  if (loading) {
    return (
      <div className="text-center py-8">
        <span className="loading loading-spinner loading-lg"></span>
        <p className="mt-4">Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Order Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="stat bg-base-200 rounded-lg shadow">
          <div className="stat-figure text-primary">
            <FaShoppingCart className="text-2xl" />
          </div>
          <div className="stat-title">Total Orders</div>
          <div className="stat-value text-primary">{filteredOrders.length}</div>
        </div>
        
        <div className="stat bg-base-200 rounded-lg shadow">
          <div className="stat-figure text-secondary">
            <FaUtensils className="text-2xl" />
          </div>
          <div className="stat-title">Items Sold</div>
          <div className="stat-value text-secondary">{totalQuantity}</div>
        </div>
        
        <div className="stat bg-base-200 rounded-lg shadow">
          <div className="stat-figure text-success">
            <span className="text-2xl">৳</span>
          </div>
          <div className="stat-title">Revenue</div>
          <div className="stat-value text-success">৳{totalRevenue}</div>
        </div>
      </div>

      {/* Order Management */}
      <div className="card bg-base-200 shadow-lg">
        <div className="card-body">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h2 className="card-title flex items-center gap-2">
              <FaShoppingCart className="text-accent" />
              Order Management ({filteredOrders.length} orders)
            </h2>
            
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search orders..."
                className="input input-bordered input-sm pl-10 w-full sm:w-auto"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/50" />
            </div>
          </div>

          {/* Orders Table */}
          <div className="overflow-x-auto">
            <table className="table table-zebra">
              <thead>
                <tr>
                  <th>Food Item</th>
                  <th>Buyer</th>
                  <th>Seller</th>
                  <th>Quantity</th>
                  <th>Total Price</th>
                  <th>Order Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map(order => (
                  <tr key={order._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="w-12 h-12 rounded">
                            <img 
                              src={order.foodImage} 
                              alt={order.foodName}
                              onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/48x48?text=Food';
                              }}
                            />
                          </div>
                        </div>
                        <div>
                          <div className="font-bold text-sm">{order.foodName}</div>
                          <div className="text-xs opacity-50">৳{order.price} each</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <FaUser className="w-3 h-3 text-primary" />
                        <div>
                          <div className="font-medium text-sm">{order.buyer?.name}</div>
                          <div className="text-xs opacity-50">{order.buyer?.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <FaUtensils className="w-3 h-3 text-secondary" />
                        <div>
                          <div className="font-medium text-sm">{order.seller?.name}</div>
                          <div className="text-xs opacity-50">{order.seller?.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-outline">{order.quantity}</span>
                    </td>
                    <td>
                      <span className="font-bold text-success">৳{order.totalPrice}</span>
                    </td>
                    <td>
                      <div className="flex items-center gap-1 text-xs">
                        <FaCalendarAlt className="w-3 h-3" />
                        {formatDate(order.createdAt)}
                      </div>
                    </td>
                    <td>
                      <button
                        onClick={() => deleteOrder(order._id)}
                        className="btn btn-xs btn-error"
                        title="Delete Order"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* No Results */}
          {filteredOrders.length === 0 && (
            <div className="text-center py-12">
              <FaShoppingCart className="text-6xl mx-auto mb-4 opacity-20" />
              <h3 className="text-xl font-bold mb-2">No Orders Found</h3>
              <p className="text-base-content/60">
                {searchTerm 
                  ? 'Try adjusting your search criteria'
                  : 'No orders have been placed yet'
                }
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderManagement;
