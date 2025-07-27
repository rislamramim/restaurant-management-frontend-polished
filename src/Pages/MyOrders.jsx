import { useState, useEffect } from 'react';
import axios from 'axios';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchMyOrders = async () => {
      try {
        const response = await axios.get('/api/orders/user'); // API to fetch orders for logged-in user
        setOrders(response.data);
      } catch (error) {
        console.error("Error fetching orders", error);
      }
    };

    fetchMyOrders();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/orders/${id}`);
      setOrders(orders.filter((order) => order._id !== id));
    } catch (error) {
      console.error("Error deleting order", error);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold">My Orders</h2>
      <div className="mt-4">
        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="flex justify-between items-center bg-gray-100 p-4 rounded-md mb-4">
              <div>
                <h3 className="text-xl font-semibold">{order.food.name}</h3>
                <p>{order.food.category}</p>
                <span className="text-gray-600">${order.food.price}</span>
                <p className="text-gray-400">Ordered on: {new Date(order.date).toLocaleDateString()}</p>
              </div>
              <button
                onClick={() => handleDelete(order._id)}
                className="bg-red-600 text-white py-1 px-3 rounded-md"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyOrders;
