import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaEdit, FaImage, FaUtensils, FaMapMarkerAlt, FaDollarSign, FaList, FaStar, FaTag, FaToggleOn, FaArrowLeft } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const UpdateFood = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    category: '',
    price: '',
    quantity: 1,
    origin: '',
    description: '',
    ratings: 0,
    isAvailable: true,
    tags: []
  });
  const [tagInput, setTagInput] = useState('');

  // Food categories
  const categories = [
    'Starters / Appetizers',
    'Main Course',
    'Dessert',
    'Beverage',
    'Snack',
    'Breakfast',
    'Lunch',
    'Dinner',
    'Fast Food',
    'Traditional',
    'Continental',
    'Asian',
    'Italian',
    'Mexican',
    'Indian',
    'Chinese',
    'Thai',
    'International',
    'Other'
  ];

  // Load existing food data
  useEffect(() => {
    const fetchFoodData = async () => {
      try {
        setLoading(true);
        
        if (!id) {
          toast.error('Food ID is required');
          navigate('/my-foods');
          return;
        }

        // console.log('Fetching food data for ID:', id);
        
        const response = await axios.get(`https://restaurant-management-server-tan.vercel.app/foods/${id}`);
        
        if (response.data.success) {
          const food = response.data.data;
          // console.log('Food data loaded:', food);
          
          // Check if current user is the owner
          if (food.addedBy?.email !== user?.email) {
            toast.error('You can only update your own foods');
            navigate('/my-foods');
            return;
          }
          
          // Populate form with existing data
          setFormData({
            name: food.name || '',
            image: food.image || '',
            category: food.category || '',
            price: food.price || '',
            quantity: food.quantity || 1,
            origin: food.origin || '',
            description: food.description || '',
            ratings: food.ratings || 0,
            isAvailable: food.isAvailable !== false,
            tags: food.tags || []
          });
          
          toast.success('Food data loaded successfully');
        } else {
          toast.error('Food not found');
          navigate('/my-foods');
        }
      } catch (error) {
        console.error('Failed to fetch food data:', error);
        toast.error('Failed to load food data');
        navigate('/my-foods');
      } finally {
        setLoading(false);
      }
    };

    if (user && id) {
      fetchFoodData();
    }
  }, [id, user, navigate]);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle tag addition
  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  // Handle tag removal
  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  // Handle tag input key press
  const handleTagKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  // Form validation
  const validateForm = () => {
    const { name, image, category, price, origin, description } = formData;
    
    if (!name.trim()) {
      toast.error('Food name is required');
      return false;
    }
    
    if (!image.trim()) {
      toast.error('Food image URL is required');
      return false;
    }
    
    if (!category) {
      toast.error('Please select a category');
      return false;
    }
    
    if (!price || parseFloat(price) <= 0) {
      toast.error('Please enter a valid price');
      return false;
    }
    
    if (!origin.trim()) {
      toast.error('Food origin is required');
      return false;
    }
    
    if (!description.trim()) {
      toast.error('Food description is required');
      return false;
    }
    
    if (description.trim().length < 10) {
      toast.error('Description must be at least 10 characters long');
      return false;
    }
    
    return true;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Please login to update food');
      navigate('/login');
      return;
    }
    
    if (!validateForm()) {
      return;
    }
    
    try {
      setSubmitting(true);
      
      const token = localStorage.getItem('serverToken');
      
      if (!token) {
        toast.error('Authentication required. Please login again.');
        navigate('/login');
        return;
      }
      
      const updateData = {
        name: formData.name.trim(),
        image: formData.image.trim(),
        category: formData.category,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity) || 1,
        origin: formData.origin.trim(),
        description: formData.description.trim(),
        ratings: parseFloat(formData.ratings) || 0,
        isAvailable: formData.isAvailable,
        tags: formData.tags
      };
      
      // console.log('Updating food with data:', updateData);
      
      const response = await axios.put(
        `https://restaurant-management-server-tan.vercel.app/foods/${id}`,
        updateData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      if (response.data.success) {
        toast.success('Food updated successfully!');
        navigate('/my-foods');
      } else {
        toast.error(response.data.message || 'Failed to update food');
      }
    } catch (error) {
      console.error('Update food error:', error);
      const errorMessage = error.response?.data?.message || 
                          error.response?.statusText || 
                          'Failed to update food. Please try again.';
      toast.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-base-100">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <span className="loading loading-spinner loading-lg text-primary"></span>
            <p className="mt-4 text-lg">Loading food data...</p>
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
          <div className="flex items-center justify-center gap-4 mb-4">
            <button
              onClick={() => navigate('/my-foods')}
              className="btn btn-ghost btn-circle"
            >
              <FaArrowLeft className="text-xl" />
            </button>
            <h1 className="text-4xl font-bold text-primary flex items-center gap-3">
              <FaEdit />
              Update Food
            </h1>
          </div>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            Update your food item details. Make sure all information is accurate and up to date.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-6">
                    {/* Food Name */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold flex items-center gap-2">
                          <FaUtensils className="text-primary" />
                          Food Name *
                        </span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter food name"
                        className="input input-bordered w-full"
                        required
                      />
                    </div>

                    {/* Food Image URL */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold flex items-center gap-2">
                          <FaImage className="text-primary" />
                          Food Image URL *
                        </span>
                      </label>
                      <input
                        type="url"
                        name="image"
                        value={formData.image}
                        onChange={handleInputChange}
                        placeholder="https://example.com/food-image.jpg"
                        className="input input-bordered w-full"
                        required
                      />
                      {formData.image && (
                        <div className="mt-2">
                          <img
                            src={formData.image}
                            alt="Food preview"
                            className="w-32 h-24 object-cover rounded-lg border"
                            onError={(e) => {
                              e.target.style.display = 'none';
                            }}
                          />
                        </div>
                      )}
                    </div>

                    {/* Category */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold flex items-center gap-2">
                          <FaList className="text-primary" />
                          Category *
                        </span>
                      </label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                        className="select select-bordered w-full"
                        required
                      >
                        <option value="">Select a category</option>
                        {categories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Price and Quantity */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text font-semibold flex items-center gap-2">
                            <FaDollarSign className="text-primary" />
                            Price (৳) *
                          </span>
                        </label>
                        <input
                          type="number"
                          name="price"
                          value={formData.price}
                          onChange={handleInputChange}
                          placeholder="Price"
                          className="input input-bordered w-full"
                          min="1"
                          step="0.01"
                          required
                        />
                      </div>

                      <div className="form-control">
                        <label className="label">
                          <span className="label-text font-semibold">
                            Quantity
                          </span>
                        </label>
                        <input
                          type="number"
                          name="quantity"
                          value={formData.quantity}
                          onChange={handleInputChange}
                          placeholder="Quantity"
                          className="input input-bordered w-full"
                          min="1"
                          max="100"
                        />
                      </div>
                    </div>

                    {/* Origin */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold flex items-center gap-2">
                          <FaMapMarkerAlt className="text-primary" />
                          Food Origin *
                        </span>
                      </label>
                      <input
                        type="text"
                        name="origin"
                        value={formData.origin}
                        onChange={handleInputChange}
                        placeholder="e.g., Bangladesh, Italy, China, International"
                        className="input input-bordered w-full"
                        required
                      />
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-6">
                    {/* Description */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold">
                          Food Description *
                        </span>
                      </label>
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        placeholder="Describe your food item, ingredients, taste, cooking method, etc."
                        className="textarea textarea-bordered h-32 resize-none"
                        required
                      />
                      <label className="label">
                        <span className="label-text-alt text-base-content/60">
                          {formData.description.length}/500 characters (minimum 10)
                        </span>
                      </label>
                    </div>

                    {/* Rating */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold flex items-center gap-2">
                          <FaStar className="text-primary" />
                          Rating (0-5)
                        </span>
                      </label>
                      <input
                        type="number"
                        name="ratings"
                        value={formData.ratings}
                        onChange={handleInputChange}
                        placeholder="0.0"
                        className="input input-bordered w-full"
                        min="0"
                        max="5"
                        step="0.1"
                      />
                    </div>

                    {/* Tags */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-semibold flex items-center gap-2">
                          <FaTag className="text-primary" />
                          Tags
                        </span>
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={tagInput}
                          onChange={(e) => setTagInput(e.target.value)}
                          onKeyPress={handleTagKeyPress}
                          placeholder="Add tags (e.g., spicy, vegetarian)"
                          className="input input-bordered flex-1"
                        />
                        <button
                          type="button"
                          onClick={handleAddTag}
                          className="btn btn-outline btn-primary"
                        >
                          Add
                        </button>
                      </div>
                      
                      {/* Display Tags */}
                      {formData.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {formData.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="badge badge-primary gap-2"
                            >
                              {tag}
                              <button
                                type="button"
                                onClick={() => handleRemoveTag(tag)}
                                className="btn btn-ghost btn-xs"
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Availability Toggle */}
                    <div className="form-control">
                      <label className="label cursor-pointer">
                        <span className="label-text font-semibold flex items-center gap-2">
                          <FaToggleOn className="text-primary" />
                          Food Available
                        </span>
                        <input
                          type="checkbox"
                          name="isAvailable"
                          checked={formData.isAvailable}
                          onChange={handleInputChange}
                          className="toggle toggle-primary"
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {/* Updated By Information */}
                <div className="bg-base-100 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Updated By:</h3>
                  <div className="flex items-center gap-3">
                    <img
                      src={user?.photoURL}
                      alt={user?.name}
                      className="w-10 h-10 rounded-full object-cover"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=FF6B35&color=fff`;
                      }}
                    />
                    <div>
                      <p className="font-medium">{user?.name}</p>
                      <p className="text-sm text-base-content/60">{user?.email}</p>
                    </div>
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary btn-lg flex-1"
                  >
                    {submitting ? (
                      <>
                        <span className="loading loading-spinner loading-sm"></span>
                        Updating Food...
                      </>
                    ) : (
                      <>
                        <FaEdit className="mr-2" />
                        Update Food
                      </>
                    )}
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => navigate('/my-foods')}
                    disabled={submitting}
                    className="btn btn-outline btn-lg flex-1"
                  >
                    Cancel
                  </button>
                </div>

                {/* Update Guidelines */}
                <div className="bg-warning/10 p-4 rounded-lg">
                  <h4 className="font-semibold text-warning mb-2">Update Guidelines:</h4>
                  <ul className="text-sm text-base-content/70 space-y-1">
                    <li>• Make sure all information is accurate and up to date</li>
                    <li>• Use high-quality images for better visibility</li>
                    <li>• Update prices according to current market rates</li>
                    <li>• Add relevant tags for better discoverability</li>
                    <li>• Toggle availability based on current stock</li>
                  </ul>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateFood;
