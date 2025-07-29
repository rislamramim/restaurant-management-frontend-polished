import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaArrowLeft, FaUser, FaMapMarkerAlt, FaTag, FaClock } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const SingleFood = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch single food data
  useEffect(() => {
    const fetchFood = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`https://restaurant-management-server-tan.vercel.app/foods/${id}`);
        
        if (response.data.success) {
          setFood(response.data.data);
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

    if (id) {
      fetchFood();
    }
  }, [id, navigate]);

  // Check if user can purchase this food
  const canPurchase = () => {
    if (!user) return false;
    if (!food) return false;
    return food.addedBy?.userId !== user.id;
  };

  // Handle purchase button click
  const handlePurchase = () => {
    if (!user) {
      toast.error('Please login to purchase food');
      navigate('/login');
      return;
    }

    if (!canPurchase()) {
      toast.error('You cannot purchase your own food');
      return;
    }

    // Navigate to purchase page
    navigate(`/purchase/${food._id}`);
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="mt-4 text-lg">Loading food details...</p>
        </div>
      </div>
    );
  }

  // Food not found
  if (!food) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🍽️</div>
          <h2 className="text-2xl font-bold mb-4">Food Not Found</h2>
          <Link to="/all-foods" className="btn btn-primary">
            Back to All Foods
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-ghost btn-sm"
          >
            <FaArrowLeft className="mr-2" />
            Back
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Food Image */}
          <div className="space-y-4">
            <div className="relative">
              <img
                src={food.image}
                alt={food.name}
                className="w-full h-96 object-cover rounded-lg shadow-lg"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/600x400?text=Food+Image';
                }}
              />
              
              {/* Category Badge */}
              <div className="absolute top-4 left-4">
                <span className="badge badge-primary badge-lg">
                  {food.category}
                </span>
              </div>

              {/* Rating Badge */}
              {food.ratings > 0 && (
                <div className="absolute top-4 right-4">
                  <span className="badge badge-warning badge-lg flex items-center gap-1">
                    <FaStar className="w-4 h-4" />
                    {food.ratings}
                  </span>
                </div>
              )}
            </div>

            {/* Tags */}
            {food.tags && food.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {food.tags.map((tag, index) => (
                  <span key={index} className="badge badge-outline badge-sm">
                    <FaTag className="mr-1 w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Food Details */}
          <div className="space-y-6">
            {/* Title and Price */}
            <div>
              <h1 className="text-3xl font-bold text-primary mb-2">
                {food.name}
              </h1>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-bold text-success">
                  ৳{food.price}
                </span>
                <span className="text-sm text-base-content/60">
                  Available: {food.quantity || 1}
                </span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-base-content/80 leading-relaxed">
                {food.description}
              </p>
            </div>

            {/* Food Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-primary" />
                  <div>
                    <span className="text-sm text-base-content/60">Origin:</span>
                    <p className="font-medium">{food.origin}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FaShoppingCart className="text-primary" />
                  <div>
                    <span className="text-sm text-base-content/60">Purchased:</span>
                    <p className="font-medium">{food.purchaseCount || 0} times</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <FaUser className="text-primary" />
                  <div>
                    <span className="text-sm text-base-content/60">Added by:</span>
                    <p className="font-medium">{food.addedBy?.name}</p>
                    <p className="text-sm text-base-content/50">{food.addedBy?.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FaClock className="text-primary" />
                  <div>
                    <span className="text-sm text-base-content/60">Added on:</span>
                    <p className="font-medium">
                      {new Date(food.createdAt).toLocaleDateString('en-GB')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase Section */}
            <div className="border-t pt-6">
              <div className="space-y-4">
                {user ? (
                  canPurchase() ? (
                    <button
                      onClick={handlePurchase}
                      className="btn btn-primary btn-lg w-full"
                    >
                      <FaShoppingCart className="mr-2" />
                      Purchase Now
                    </button>
                  ) : (
                    <div className="text-center p-4 bg-warning/10 rounded-lg">
                      <p className="text-warning font-medium">
                        You cannot purchase your own food
                      </p>
                    </div>
                  )
                ) : (
                  <div className="text-center space-y-3">
                    <p className="text-base-content/70">
                      Please login to purchase this food
                    </p>
                    <Link to="/login" className="btn btn-primary btn-lg w-full">
                      Login to Purchase
                    </Link>
                  </div>
                )}

                {/* Additional Actions */}
                <div className="flex gap-3">
                  <Link
                    to="/all-foods"
                    className="btn btn-outline flex-1"
                  >
                    Browse More Foods
                  </Link>
                  {user && food.addedBy?.userId === user.id && (
                    <Link
                      to={`/update-food/${food._id}`}
                      className="btn btn-secondary flex-1"
                    >
                      Update Food
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleFood;
