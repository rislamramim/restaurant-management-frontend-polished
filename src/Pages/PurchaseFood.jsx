import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaShoppingCart, FaUser, FaCalendarAlt } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const PurchaseFood = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);
  const [quantity, setQuantity] = useState(1);

  // Fetch food data
  useEffect(() => {
    const fetchFood = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`https://restaurant-management-server-tan.vercel.app/foods/${id}`);
        
        if (response.data.success) {
          const foodData = response.data.data;
          
          // Check if user is trying to purchase own food
          if (user && foodData.addedBy?.userId === user.id) {
            toast.error('You cannot purchase your own food');
            navigate(`/food/${id}`);
            return;
          }
          
          setFood(foodData);
        } else {
          toast.error('Food not found');
          navigate('/all-foods');
        }
      } catch (error) {
        console.error('Failed to fetch food:', error);
        toast.error('Failed to load food details');
        navigate('/all-foods');
      } finally {
        setLoading(false);
      }
    };

    if (id && user) {
      fetchFood();
    } else if (!user) {
      toast.error('Please login to purchase food');
      navigate('/login');
    }
  }, [id, user, navigate]);

  // Handle quantity change
  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0 && value <= 10) {
      setQuantity(value);
    }
  };

  // Handle purchase
  const handlePurchase = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Please login to purchase');
      navigate('/login');
      return;
    }

    if (quantity < 1 || quantity > 10) {
      toast.error('Quantity must be between 1 and 10');
      return;
    }

    try {
      setPurchasing(true);
      
      const token = localStorage.getItem('serverToken');


      
      const response = await axios.post(
        'https://restaurant-management-server-tan.vercel.app/orders',
        {
          foodId: food._id,
          quantity: quantity
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {
        toast.success('Order placed successfully!');
        navigate('/my-orders');
      }
    } catch (error) {
      console.error('Purchase failed:', error);
      const message = error.response?.data?.message || 'Purchase failed';
      toast.error(message);
    } finally {
      setPurchasing(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="mt-4 text-lg">Loading purchase details...</p>
        </div>
      </div>
    );
  }

  // Food not found or unauthorized
  if (!food) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🚫</div>
          <h2 className="text-2xl font-bold mb-4">Purchase Not Available</h2>
          <button
            onClick={() => navigate('/all-foods')}
            className="btn btn-primary"
          >
            Back to All Foods
          </button>
        </div>
      </div>
    );
  }

  const totalPrice = food.price * quantity;

  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate(`/food/${food._id}`)}
            className="btn btn-ghost btn-sm"
          >
            <FaArrowLeft className="mr-2" />
            Back to Food Details
          </button>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">
              Purchase Food
            </h1>
            <p className="text-base-content/70">
              Complete your order details below
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Food Summary */}
            <div className="card bg-base-200 shadow-lg">
              <div className="card-body">
                <h2 className="card-title text-xl mb-4">Order Summary</h2>
                
                <div className="flex gap-4 mb-4">
                  <img
                    src={food.image}
                    alt={food.name}
                    className="w-20 h-20 object-cover rounded-lg"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/80x80?text=Food';
                    }}
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{food.name}</h3>
                    <p className="text-sm text-base-content/70">{food.category}</p>
                    <p className="text-primary font-bold">৳{food.price} each</p>
                  </div>
                </div>

                <div className="divider"></div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Unit Price:</span>
                    <span className="font-medium">৳{food.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Quantity:</span>
                    <span className="font-medium">{quantity}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Price:</span>
                    <span className="text-primary">৳{totalPrice}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase Form */}
            <div className="card bg-base-200 shadow-lg">
              <div className="card-body">
                <h2 className="card-title text-xl mb-4">Purchase Details</h2>
                
                <form onSubmit={handlePurchase} className="space-y-4">
                  {/* Buyer Information */}
                  <div>
                    <label className="label">
                      <span className="label-text font-medium">Buyer Information</span>
                    </label>
                    <div className="bg-base-100 p-4 rounded-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <FaUser className="text-primary" />
                        <span className="font-medium">{user?.name}</span>
                      </div>
                      <p className="text-sm text-base-content/70">{user?.email}</p>
                    </div>
                  </div>

                  {/* Quantity Selection */}
                  <div>
                    <label className="label">
                      <span className="label-text font-medium">Quantity</span>
                    </label>
                    <select
                      value={quantity}
                      onChange={handleQuantityChange}
                      className="select select-bordered w-full"
                      required
                    >
                      {[...Array(10)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1}
                        </option>
                      ))}
                    </select>
                    <label className="label">
                      <span className="label-text-alt text-base-content/60">
                        Maximum 10 items per order
                      </span>
                    </label>
                  </div>

                  {/* Buying Date */}
                  <div>
                    <label className="label">
                      <span className="label-text font-medium">Buying Date</span>
                    </label>
                    <div className="bg-base-100 p-3 rounded-lg flex items-center gap-3">
                      <FaCalendarAlt className="text-primary" />
                      <span>{new Date().toLocaleDateString('en-GB')}</span>
                    </div>
                  </div>

                  {/* Seller Information */}
                  <div>
                    <label className="label">
                      <span className="label-text font-medium">Seller Information</span>
                    </label>
                    <div className="bg-base-100 p-4 rounded-lg">
                      <p className="font-medium">{food.addedBy?.name}</p>
                      <p className="text-sm text-base-content/70">{food.addedBy?.email}</p>
                    </div>
                  </div>

                  {/* Purchase Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={purchasing}
                      className="btn btn-primary btn-lg w-full"
                    >
                      {purchasing ? (
                        <>
                          <span className="loading loading-spinner loading-sm mr-2"></span>
                          Processing...
                        </>
                      ) : (
                        <>
                          <FaShoppingCart className="mr-2" />
                          Confirm Purchase - ৳{totalPrice}
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseFood;
