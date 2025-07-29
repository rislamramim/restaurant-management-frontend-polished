import React, { useState, useEffect } from 'react';
import { FaUtensils, FaEdit, FaTrash, FaSearch, FaEye, FaFilter } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const FoodManagement = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://restaurant-management-server-tan.vercel.app/foods');
      
      if (response.data.success) {
        setFoods(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch foods:', error);
      toast.error('Failed to load foods');
    } finally {
      setLoading(false);
    }
  };

  const deleteFood = async (foodId) => {
    if (!confirm('Are you sure you want to delete this food?')) return;
    
    try {
      const token = localStorage.getItem('serverToken');
      
      const response = await axios.delete(
        `https://restaurant-management-server-tan.vercel.app/foods/${foodId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        toast.success('Food deleted successfully');
        fetchFoods(); // Refresh list
      }
    } catch (error) {
      console.error('Failed to delete food:', error);
      toast.error('Failed to delete food');
    }
  };

  // Get unique categories
  const categories = ['All', ...new Set(foods.map(food => food.category))];

  // Filter foods
  const filteredFoods = foods.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         food.addedBy?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="text-center py-8">
        <span className="loading loading-spinner loading-lg"></span>
        <p className="mt-4">Loading foods...</p>
      </div>
    );
  }

  return (
    <div className="card bg-base-200 shadow-lg">
      <div className="card-body">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="card-title flex items-center gap-2">
            <FaUtensils className="text-secondary" />
            Food Management ({filteredFoods.length} of {foods.length} foods)
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-2">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search foods..."
                className="input input-bordered input-sm pl-10 w-full sm:w-auto"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/50" />
            </div>
            
            {/* Category Filter */}
            <div className="relative">
              <select
                className="select select-bordered select-sm w-full sm:w-auto"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Foods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredFoods.map(food => (
            <div key={food._id} className="card bg-base-100 shadow hover:shadow-lg transition-shadow">
              <figure className="h-32 overflow-hidden">
                <img 
                  src={food.image} 
                  alt={food.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200?text=Food+Image';
                  }}
                />
              </figure>
              
              <div className="card-body p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="card-title text-sm line-clamp-1">{food.name}</h3>
                  <span className="badge badge-primary badge-sm">{food.category}</span>
                </div>
                
                <div className="space-y-1 text-xs text-base-content/70 mb-3">
                  <p className="flex items-center gap-1">
                    <FaUtensils className="w-3 h-3" />
                    by {food.addedBy?.name}
                  </p>
                  <p>Price: <span className="font-bold text-primary">৳{food.price}</span></p>
                  <p>Origin: {food.origin}</p>
                  <p>Sales: {food.purchaseCount || 0} times</p>
                </div>
                
                <div className="card-actions justify-between">
                  <div className="flex gap-1">
                    <Link
                      to={`/food/${food._id}`}
                      className="btn btn-xs btn-outline btn-primary"
                      title="View Details"
                    >
                      <FaEye />
                    </Link>
                    <Link
                      to={`/update-food/${food._id}`}
                      className="btn btn-xs btn-outline btn-secondary"
                      title="Edit Food"
                    >
                      <FaEdit />
                    </Link>
                  </div>
                  
                  <button
                    onClick={() => deleteFood(food._id)}
                    className="btn btn-xs btn-outline btn-error"
                    title="Delete Food"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredFoods.length === 0 && (
          <div className="text-center py-12">
            <FaUtensils className="text-6xl mx-auto mb-4 opacity-20" />
            <h3 className="text-xl font-bold mb-2">No Foods Found</h3>
            <p className="text-base-content/60">
              {searchTerm || selectedCategory !== 'All' 
                ? 'Try adjusting your search or filter criteria'
                : 'No foods have been added yet'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodManagement;
