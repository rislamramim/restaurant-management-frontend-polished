// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { FaEdit, FaEye, FaPlus, FaSearch, FaStar, FaCalendarAlt, FaShoppingCart, FaUtensils } from 'react-icons/fa';
// import axios from 'axios';
// import toast from 'react-hot-toast';
// import { useAuth } from '../context/AuthContext';

// const MyFoods = () => {
//   const { user } = useAuth();
//   const navigate = useNavigate();
//   const [foods, setFoods] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filteredFoods, setFilteredFoods] = useState([]);

//   // Fetch user's foods
//   useEffect(() => {
//     // const fetchMyFoods = async () => {
//     //   try {
//     //     setLoading(true);
//     //     const token = localStorage.getItem('serverToken');
        
//     //     const response = await axios.get('http://localhost:5000/foods/my-foods', {
//     //       headers: {
//     //         Authorization: `Bearer ${token}`
//     //       }
//     //     });

//     //     if (response.data.success) {
//     //       setFoods(response.data.data);
//     //       setFilteredFoods(response.data.data);
//     //     }
//     //   } catch (error) {
//     //     console.error('Failed to fetch my foods:', error);
//     //     toast.error('Failed to load your foods');
//     //   } finally {
//     //     setLoading(false);
//     //   }
//     // };

// // MyFoods.jsx - Email-based approach
// const fetchMyFoods = async () => {
//   try {
//     setLoading(true);
    
//     console.log('=== SIMPLE CLIENT APPROACH ===');
//     console.log('User object:', user);
    
//     if (!user || !user.email) {
//       console.log('No user or email found');
//       toast.error('Please login to view your foods');
//       navigate('/login');
//       return;
//     }
    
//     console.log('Fetching foods for email:', user.email);
    
//     // Direct email-based API call - No JWT token needed
//     const response = await axios.get(`http://localhost:5000/foods/user-foods/${user.email}`);

//     console.log('API Response:', response.data);

//     if (response.data.success) {
//       setFoods(response.data.data);
//       setFilteredFoods(response.data.data);
      
//       if (response.data.data.length > 0) {
//         toast.success(`Loaded ${response.data.data.length} foods successfully`);
//       } else {
//         toast.info('No foods found. Add your first food!');
//       }
//     } else {
//       toast.error(response.data.message || 'Failed to load foods');
//     }
//   } catch (error) {
//     console.error('=== CLIENT ERROR ===');
//     console.error('Error:', error);
    
//     const errorMessage = error.response?.data?.message || 
//                         'Failed to load your foods';
//     toast.error(errorMessage);
//   } finally {
//     setLoading(false);
//   }
// };

//     if (user) {
//       fetchMyFoods();
//     }
//   }, [user]);





//   // Search functionality
//   useEffect(() => {
//     if (searchTerm.trim() === '') {
//       setFilteredFoods(foods);
//     } else {
//       const filtered = foods.filter(food =>
//         food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         food.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         food.description.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//       setFilteredFoods(filtered);
//     }
//   }, [searchTerm, foods]);

//   // Calculate statistics
//   const totalFoods = foods.length;
//   const totalPurchases = foods.reduce((sum, food) => sum + (food.purchaseCount || 0), 0);
//   const averageRating = foods.length > 0 
//     ? (foods.reduce((sum, food) => sum + (food.ratings || 0), 0) / foods.length).toFixed(1)
//     : 0;
//   const totalRevenue = foods.reduce((sum, food) => sum + ((food.purchaseCount || 0) * food.price), 0);

//   // Format date
//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString('en-GB', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   // Loading state
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-base-100">
//         <div className="container mx-auto px-4 py-8">
//           <div className="text-center">
//             <span className="loading loading-spinner loading-lg text-primary"></span>
//             <p className="mt-4 text-lg">Loading your foods...</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-base-100">
//       <div className="container mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
//             <FaUtensils />
//             My Foods
//           </h1>
//           <p className="text-lg text-base-content/70">
//             Manage and track your food items
//           </p>
//         </div>

//         {foods.length > 0 ? (
//           <div className="space-y-8">
//             {/* Statistics Dashboard */}
//             <div className="stats shadow w-full">
//               <div className="stat">
//                 <div className="stat-figure text-primary">
//                   <FaUtensils className="text-3xl" />
//                 </div>
//                 <div className="stat-title">Total Foods</div>
//                 <div className="stat-value text-primary">{totalFoods}</div>
//                 <div className="stat-desc">Items added</div>
//               </div>
              
//               <div className="stat">
//                 <div className="stat-figure text-secondary">
//                   <FaShoppingCart className="text-3xl" />
//                 </div>
//                 <div className="stat-title">Total Sales</div>
//                 <div className="stat-value text-secondary">{totalPurchases}</div>
//                 <div className="stat-desc">Items sold</div>
//               </div>

//               <div className="stat">
//                 <div className="stat-figure text-accent">
//                   <FaStar className="text-3xl" />
//                 </div>
//                 <div className="stat-title">Avg Rating</div>
//                 <div className="stat-value text-accent">{averageRating}</div>
//                 <div className="stat-desc">Out of 5.0</div>
//               </div>

//               <div className="stat">
//                 <div className="stat-figure text-success">
//                   <span className="text-3xl">৳</span>
//                 </div>
//                 <div className="stat-title">Revenue</div>
//                 <div className="stat-value text-success">৳{totalRevenue}</div>
//                 <div className="stat-desc">Total earned</div>
//               </div>
//             </div>

//             {/* Search and Add Button */}
//             <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
//               <div className="relative flex-1 max-w-md">
//                 <input
//                   type="text"
//                   placeholder="Search your foods..."
//                   className="input input-bordered w-full pl-10 pr-4"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//                 <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/50" />
//               </div>
              
//               <Link to="/add-food" className="btn btn-primary">
//                 <FaPlus className="mr-2" />
//                 Add New Food
//               </Link>
//             </div>

//             {/* Results Count */}
//             <div className="flex justify-between items-center">
//               <p className="text-base-content/70">
//                 Showing {filteredFoods.length} of {totalFoods} foods
//                 {searchTerm && (
//                   <span className="ml-2 text-primary font-medium">
//                     for "{searchTerm}"
//                   </span>
//                 )}
//               </p>
              
//               {searchTerm && (
//                 <button
//                   onClick={() => setSearchTerm('')}
//                   className="btn btn-ghost btn-sm"
//                 >
//                   Clear Search
//                 </button>
//               )}
//             </div>

//             {/* Foods Grid */}
//             {filteredFoods.length > 0 ? (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//                 {filteredFoods.map((food) => (
//                   <div key={food._id} className="card bg-base-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
//                     {/* Food Image */}
//                     <figure className="relative h-48 overflow-hidden">
//                       <img
//                         src={food.image}
//                         alt={food.name}
//                         className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
//                         onError={(e) => {
//                           e.target.src = 'https://via.placeholder.com/300x200?text=Food+Image';
//                         }}
//                       />
                      
//                       {/* Status Badge */}
//                       <div className="absolute top-2 left-2">
//                         <span className={`badge badge-sm ${food.isAvailable ? 'badge-success' : 'badge-error'}`}>
//                           {food.isAvailable ? 'Available' : 'Unavailable'}
//                         </span>
//                       </div>

//                       {/* Category Badge */}
//                       <div className="absolute top-2 right-2">
//                         <span className="badge badge-primary badge-sm">
//                           {food.category}
//                         </span>
//                       </div>
//                     </figure>

//                     {/* Card Body */}
//                     <div className="card-body p-4">
//                       {/* Food Name */}
//                       <h2 className="card-title text-lg font-bold line-clamp-1">
//                         {food.name}
//                       </h2>

//                       {/* Description */}
//                       <p className="text-base-content/70 text-sm line-clamp-2 mb-2">
//                         {food.description}
//                       </p>

//                       {/* Food Details */}
//                       <div className="space-y-2 mb-4">
//                         <div className="flex justify-between items-center">
//                           <span className="text-sm text-base-content/60">Price:</span>
//                           <span className="font-bold text-primary text-lg">
//                             ৳{food.price}
//                           </span>
//                         </div>
                        
//                         <div className="flex justify-between items-center">
//                           <span className="text-sm text-base-content/60">Origin:</span>
//                           <span className="text-sm font-medium">{food.origin}</span>
//                         </div>

//                         <div className="flex justify-between items-center">
//                           <span className="text-sm text-base-content/60">Sold:</span>
//                           <span className="text-sm font-medium">
//                             {food.purchaseCount || 0} times
//                           </span>
//                         </div>

//                         {food.ratings > 0 && (
//                           <div className="flex justify-between items-center">
//                             <span className="text-sm text-base-content/60">Rating:</span>
//                             <div className="flex items-center gap-1">
//                               <FaStar className="text-warning w-3 h-3" />
//                               <span className="text-sm font-medium">{food.ratings}</span>
//                             </div>
//                           </div>
//                         )}
//                       </div>

//                       {/* Tags */}
//                       {food.tags && food.tags.length > 0 && (
//                         <div className="flex flex-wrap gap-1 mb-4">
//                           {food.tags.slice(0, 3).map((tag, index) => (
//                             <span key={index} className="badge badge-outline badge-xs">
//                               {tag}
//                             </span>
//                           ))}
//                           {food.tags.length > 3 && (
//                             <span className="badge badge-outline badge-xs">
//                               +{food.tags.length - 3}
//                             </span>
//                           )}
//                         </div>
//                       )}

//                       {/* Added Date */}
//                       <div className="mb-4">
//                         <div className="flex items-center gap-2 text-xs text-base-content/50">
//                           <FaCalendarAlt />
//                           <span>Added on {formatDate(food.createdAt)}</span>
//                         </div>
//                       </div>

//                       {/* Action Buttons */}
//                       <div className="card-actions justify-between">
//                         <Link
//                           to={`/food/${food._id}`}
//                           className="btn btn-outline btn-primary btn-sm flex-1 mr-2"
//                         >
//                           <FaEye className="mr-1" />
//                           View
//                         </Link>
//                         <Link
//                           to={`/update-food/${food._id}`}
//                           className="btn btn-secondary btn-sm flex-1"
//                         >
//                           <FaEdit className="mr-1" />
//                           Update
//                         </Link>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               // No Search Results
//               <div className="text-center py-12">
//                 <div className="text-6xl mb-4">🔍</div>
//                 <h3 className="text-2xl font-bold mb-2">No Foods Found</h3>
//                 <p className="text-base-content/70 mb-4">
//                   No foods match your search "{searchTerm}"
//                 </p>
//                 <button
//                   onClick={() => setSearchTerm('')}
//                   className="btn btn-primary"
//                 >
//                   Clear Search
//                 </button>
//               </div>
//             )}
//           </div>
//         ) : (
//           // No Foods Added Yet
//           <div className="text-center py-12">
//             <div className="text-6xl mb-6">🍽️</div>
//             <h3 className="text-2xl font-bold mb-4">No Foods Added Yet</h3>
//             <p className="text-base-content/70 mb-6 max-w-md mx-auto">
//               You haven't added any foods yet. Start sharing your delicious creations with the community!
//             </p>
//             <div className="space-y-4">
//               <Link to="/add-food" className="btn btn-primary btn-lg">
//                 <FaPlus className="mr-2" />
//                 Add Your First Food
//               </Link>
//               <div className="text-sm text-base-content/50">
//                 <p>Share your recipes and earn from food sales</p>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Quick Actions */}
//         {foods.length > 0 && (
//           <div className="text-center mt-12">
//             <div className="space-x-4">
//               <Link to="/add-food" className="btn btn-primary">
//                 <FaPlus className="mr-2" />
//                 Add More Food
//               </Link>
//               <Link to="/all-foods" className="btn btn-secondary">
//                 Browse All Foods
//               </Link>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MyFoods;


import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEdit, FaEye, FaPlus, FaSearch, FaStar, FaCalendarAlt, FaShoppingCart, FaUtensils } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const MyFoods = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredFoods, setFilteredFoods] = useState([]);

  // Fetch user's foods
  useEffect(() => {
    const fetchMyFoods = async () => {
      if (!user || !user.email) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        
        const response = await axios.get(`http://localhost:5000/foods/user-foods/${user.email}`);

        if (response.data.success) {
          setFoods(response.data.data);
          setFilteredFoods(response.data.data);
          
          if (response.data.data.length > 0) {
            toast.success(`Loaded ${response.data.data.length} foods successfully`);
          }
        } else {
          toast.error(response.data.message || 'Failed to load foods');
        }
      } catch (error) {
        console.error('Failed to fetch foods:', error);
        toast.error('Failed to load your foods');
      } finally {
        setLoading(false);
      }
    };

    fetchMyFoods();
  }, [user]);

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

  // Calculate statistics
  const totalFoods = foods.length;
  const totalPurchases = foods.reduce((sum, food) => sum + (food.purchaseCount || 0), 0);
  const averageRating = foods.length > 0 
    ? (foods.reduce((sum, food) => sum + (food.ratings || 0), 0) / foods.length).toFixed(1)
    : 0;
  const totalRevenue = foods.reduce((sum, food) => sum + ((food.purchaseCount || 0) * food.price), 0);

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-base-100">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <span className="loading loading-spinner loading-lg text-primary"></span>
            <p className="mt-4 text-lg">Loading your foods...</p>
          </div>
        </div>
      </div>
    );
  }

  // Not authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Authentication Required</h2>
          <p className="mb-4">Please login to view your foods</p>
          <Link to="/login" className="btn btn-primary">
            Go to Login
          </Link>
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
            <FaUtensils />
            My Foods
          </h1>
          <p className="text-lg text-base-content/70">
            Manage and track your food items
          </p>
        </div>

        {foods.length > 0 ? (
          <div className="space-y-8">
            {/* Statistics Dashboard */}
            <div className="stats shadow w-full">
              <div className="stat">
                <div className="stat-figure text-primary">
                  <FaUtensils className="text-3xl" />
                </div>
                <div className="stat-title">Total Foods</div>
                <div className="stat-value text-primary">{totalFoods}</div>
                <div className="stat-desc">Items added</div>
              </div>
              
              <div className="stat">
                <div className="stat-figure text-secondary">
                  <FaShoppingCart className="text-3xl" />
                </div>
                <div className="stat-title">Total Sales</div>
                <div className="stat-value text-secondary">{totalPurchases}</div>
                <div className="stat-desc">Items sold</div>
              </div>

              <div className="stat">
                <div className="stat-figure text-accent">
                  <FaStar className="text-3xl" />
                </div>
                <div className="stat-title">Avg Rating</div>
                <div className="stat-value text-accent">{averageRating}</div>
                <div className="stat-desc">Out of 5.0</div>
              </div>

              <div className="stat">
                <div className="stat-figure text-success">
                  <span className="text-3xl">৳</span>
                </div>
                <div className="stat-title">Revenue</div>
                <div className="stat-value text-success">৳{totalRevenue}</div>
                <div className="stat-desc">Total earned</div>
              </div>
            </div>

            {/* Search and Add Button */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <input
                  type="text"
                  placeholder="Search your foods..."
                  className="input input-bordered w-full pl-10 pr-4"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/50" />
              </div>
              
              <Link to="/add-food" className="btn btn-primary">
                <FaPlus className="mr-2" />
                Add New Food
              </Link>
            </div>

            {/* Results Count */}
            <div className="flex justify-between items-center">
              <p className="text-base-content/70">
                Showing {filteredFoods.length} of {totalFoods} foods
                {searchTerm && (
                  <span className="ml-2 text-primary font-medium">
                    for "{searchTerm}"
                  </span>
                )}
              </p>
              
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="btn btn-ghost btn-sm"
                >
                  Clear Search
                </button>
              )}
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
                      
                      {/* Status Badge */}
                      <div className="absolute top-2 left-2">
                        <span className={`badge badge-sm ${food.isAvailable !== false ? 'badge-success' : 'badge-error'}`}>
                          {food.isAvailable !== false ? 'Available' : 'Unavailable'}
                        </span>
                      </div>

                      {/* Category Badge */}
                      <div className="absolute top-2 right-2">
                        <span className="badge badge-primary badge-sm">
                          {food.category}
                        </span>
                      </div>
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
                          <span className="text-sm text-base-content/60">Sold:</span>
                          <span className="text-sm font-medium">
                            {food.purchaseCount || 0} times
                          </span>
                        </div>

                        {food.ratings > 0 && (
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-base-content/60">Rating:</span>
                            <div className="flex items-center gap-1">
                              <FaStar className="text-warning w-3 h-3" />
                              <span className="text-sm font-medium">{food.ratings}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Tags */}
                      {food.tags && food.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-4">
                          {food.tags.slice(0, 3).map((tag, index) => (
                            <span key={index} className="badge badge-outline badge-xs">
                              {tag}
                            </span>
                          ))}
                          {food.tags.length > 3 && (
                            <span className="badge badge-outline badge-xs">
                              +{food.tags.length - 3}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Added Date */}
                      <div className="mb-4">
                        <div className="flex items-center gap-2 text-xs text-base-content/50">
                          <FaCalendarAlt />
                          <span>Added on {formatDate(food.createdAt)}</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="card-actions justify-between">
                        <Link
                          to={`/food/${food._id}`}
                          className="btn btn-outline btn-primary btn-sm flex-1 mr-2"
                        >
                          <FaEye className="mr-1" />
                          View
                        </Link>
                        <Link
                          to={`/update-food/${food._id}`}
                          className="btn btn-secondary btn-sm flex-1"
                        >
                          <FaEdit className="mr-1" />
                          Update
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // No Search Results
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold mb-2">No Foods Found</h3>
                <p className="text-base-content/70 mb-4">
                  No foods match your search "{searchTerm}"
                </p>
                <button
                  onClick={() => setSearchTerm('')}
                  className="btn btn-primary"
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        ) : (
          // No Foods Added Yet
          <div className="text-center py-12">
            <div className="text-6xl mb-6">🍽️</div>
            <h3 className="text-2xl font-bold mb-4">No Foods Added Yet</h3>
            <p className="text-base-content/70 mb-6 max-w-md mx-auto">
              You haven't added any foods yet. Start sharing your delicious creations with the community!
            </p>
            <div className="space-y-4">
              <Link to="/add-food" className="btn btn-primary btn-lg">
                <FaPlus className="mr-2" />
                Add Your First Food
              </Link>
              <div className="text-sm text-base-content/50">
                <p>Share your recipes and earn from food sales</p>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        {foods.length > 0 && (
          <div className="text-center mt-12">
            <div className="space-x-4">
              <Link to="/add-food" className="btn btn-primary">
                <FaPlus className="mr-2" />
                Add More Food
              </Link>
              <Link to="/all-foods" className="btn btn-secondary">
                Browse All Foods
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyFoods;
