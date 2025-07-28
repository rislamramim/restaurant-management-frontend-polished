import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaEye, FaShoppingCart, FaStar } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';

const AllFoods = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredFoods, setFilteredFoods] = useState([]);

  // Fetch foods from server
  useEffect(() => {
    const fetchFoods = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:5000/foods');
        
        if (response.data.success) {
          setFoods(response.data.data);
          setFilteredFoods(response.data.data);
        }
      } catch (error) {
        console.error('Failed to fetch foods:', error);
        toast.error('Failed to load foods');
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, []);

  // Search functionality
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredFoods(foods);
    } else {
      const filtered = foods.filter(food =>
        food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredFoods(filtered);
    }
  }, [searchTerm, foods]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-base-100">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <span className="loading loading-spinner loading-lg text-primary"></span>
            <p className="mt-4 text-lg">Loading delicious foods...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4">All Foods</h1>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            Discover our complete collection of delicious foods from around the world
          </p>
        </div>

        {/* Search Section */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search foods, categories..."
              className="input input-bordered w-full pl-10 pr-4"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/50" />
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-base-content/70">
            Showing {filteredFoods.length} of {foods.length} foods
            {searchTerm && (
              <span className="ml-2 text-primary font-medium">
                for "{searchTerm}"
              </span>
            )}
          </p>
        </div>

        {/* Foods Grid */}
        {filteredFoods.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredFoods.map((food) => (
              <div key={food._id} className="card bg-base-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                {/* Food Image */}
                <figure className="relative h-48 overflow-hidden">
                  <img
                    src={food.image}
                    alt={food.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x200?text=Food+Image';
                    }}
                  />
                  {/* Category Badge */}
                  <div className="absolute top-2 left-2">
                    <span className="badge badge-primary badge-sm">
                      {food.category}
                    </span>
                  </div>
                  {/* Rating Badge */}
                  {food.ratings > 0 && (
                    <div className="absolute top-2 right-2">
                      <span className="badge badge-warning badge-sm flex items-center gap-1">
                        <FaStar className="w-3 h-3" />
                        {food.ratings}
                      </span>
                    </div>
                  )}
                </figure>

                {/* Card Body */}
                <div className="card-body p-4">
                  {/* Food Name */}
                  <h2 className="card-title text-lg font-bold line-clamp-1">
                    {food.name}
                  </h2>

                  {/* Description */}
                  <p className="text-base-content/70 text-sm line-clamp-2 mb-2">
                    {food.description}
                  </p>

                  {/* Food Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-base-content/60">Price:</span>
                      <span className="font-bold text-primary text-lg">
                        ৳{food.price}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-base-content/60">Origin:</span>
                      <span className="text-sm font-medium">{food.origin}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm text-base-content/60">Purchased:</span>
                      <span className="text-sm font-medium">
                        {food.purchaseCount || 0} times
                      </span>
                    </div>
                  </div>

                  {/* Added By */}
                  <div className="mb-4">
                    <p className="text-xs text-base-content/50">
                      Added by: <span className="font-medium">{food.addedBy?.name}</span>
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="card-actions justify-between">
                    <Link
                      to={`/food/${food._id}`}
                      className="btn btn-outline btn-primary btn-sm flex-1 mr-2"
                    >
                      <FaEye className="mr-1" />
                      Details
                    </Link>
                    <Link
                      to={`/purchase/${food._id}`}
                      className="btn btn-primary btn-sm flex-1"
                    >
                      <FaShoppingCart className="mr-1" />
                      Order
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // No Foods Found
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-2xl font-bold mb-2">No Foods Found</h3>
            <p className="text-base-content/70 mb-4">
              {searchTerm 
                ? `No foods match your search "${searchTerm}"`
                : "No foods available at the moment"
              }
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="btn btn-primary"
              >
                Clear Search
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllFoods;
